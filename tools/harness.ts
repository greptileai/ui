import AxeBuilder from "@axe-core/playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, relative, resolve } from "node:path";
import type { Page } from "playwright";
import type { Story } from "../src/stories";

export type Violation = { id: string; impact?: string | null; help: string; nodes: { target: unknown[] }[] };
export type Viewport = "desktop" | "mobile";
export type StoryEntry = { id: string; viewport: Viewport; play?: Story["play"] };

export const viewports = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } } as const;

/**
 * The color schemes a story can render in. The story page puts `scheme-light` or `scheme-dark` on its root: a class, not an
 * inline style, because builds that rewrite light-dark() for older browsers only follow a color-scheme set in CSS.
 */
export const schemes = ["light", "dark"] as const;
export type Scheme = (typeof schemes)[number];

/** axe rules the story page causes rather than the component: portaled overlays sit outside its one landmark. */
const storyPageRules = ["region", "page-has-heading-one", "landmark-one-main"];
const storyDirs = ["composites", "primitives", "studio"];

function storyFiles(root: string): [string, string][] {
  return storyDirs.flatMap((dir) => {
    const base = join(root, "src", dir);
    return (existsSync(base) ? readdirSync(base).sort() : [])
      .map((component): [string, string] => [component, join(base, component, `${component}.stories.tsx`)])
      .filter(([, file]) => existsSync(file));
  });
}

export async function listStories(root: string): Promise<StoryEntry[]> {
  const entries: StoryEntry[] = [];
  for (const [component, file] of storyFiles(root)) {
    const stories: Record<string, Story> = await import(file);
    for (const [name, story] of Object.entries(stories)) {
      entries.push({ id: `${component}/${name}`, viewport: storyViewport(story), play: story.play });
    }
  }
  return entries;
}

export function storyViewport(story: { viewport?: "mobile" } | undefined): Viewport {
  return story?.viewport ?? "desktop";
}

export async function buildStoryPage(root: string): Promise<string> {
  const page = join(root, ".see", "stories");
  rmSync(page, { recursive: true, force: true });
  mkdirSync(page, { recursive: true });
  writeFileSync(
    join(page, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Story</title><link rel="stylesheet" href="./stories.css"></head><body class="bg-surface text-ink p-8"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`,
  );
  writeFileSync(
    join(page, "stories.css"),
    `@import "tailwindcss";\n@import "../../src/theme.css";\n@source inline("scheme-light scheme-dark");\n`,
  );
  const files = storyFiles(root);
  writeFileSync(
    join(page, "main.tsx"),
    `import { StrictMode, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
${files.map(([, file], i) => `import * as stories${i} from ${JSON.stringify(relative(page, file).replace(/\.tsx$/, ""))};`).join("\n")}

type Story = { render?: () => ReactNode };
const modules: Record<string, Record<string, Story>> = { ${files.map(([component], i) => `${JSON.stringify(component)}: stories${i}`).join(", ")} };
const params = new URLSearchParams(location.search);
const id = params.get("story") ?? "";
const [component, name] = id.split("/");
const scheme = params.get("scheme");
if (scheme) document.documentElement.classList.add("scheme-" + scheme);

function fail(error: unknown) {
  document.body.dataset.story = "error";
  document.body.dataset.error = error instanceof Error ? error.message : String(error);
}
addEventListener("error", (event) => fail(event.error ?? event.message));
addEventListener("unhandledrejection", (event) => fail(event.reason));

function View({ story }: { story: Required<Story> }) {
  useEffect(() => { document.body.dataset.story ??= "ready"; }, []);
  return story.render();
}

const story = modules[component]?.[name];
if (!story?.render) fail(\`No story "\${id}"\`);
else {
  document.title = id;
  createRoot(document.getElementById("root")!, { onUncaughtError: fail }).render(
    <StrictMode>
      <main>
        <h1 className="sr-only">{id}</h1>
        <View story={story as Required<Story>} />
      </main>
    </StrictMode>,
  );
}
`,
  );
  // Apps run this file without bun-plugin-tailwind, a devDependency, so it loads only when the library builds a page.
  const tailwind = (await import("bun-plugin-tailwind")).default;
  const dist = join(page, "dist");
  const result = await Bun.build({
    entrypoints: [join(page, "index.html")],
    outdir: dist,
    plugins: [tailwind],
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
  });
  if (!result.success) throw new AggregateError(result.logs, "Couldn't build the story page");
  return dist;
}

const types: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

export async function serve(dir: string): Promise<{ url: string; close: () => void }> {
  const server = createServer((req, res) => {
    const path = resolve(dir, `.${decodeURIComponent((req.url ?? "/").split("?")[0])}`);
    const file = path.startsWith(dir) && existsSync(path) && extname(path) ? path : join(dir, "index.html");
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    res.end(readFileSync(file));
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
  const { port } = server.address() as AddressInfo;
  return { url: `http://127.0.0.1:${port}/`, close: () => server.close() };
}

export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

/**
 * Waits until enter transitions have run: Base UI starts them a frame after mount, so wait two frames first. A looping
 * animation, such as a loading spinner, never finishes, so it isn't waited for.
 */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  await page.waitForFunction(() =>
    document
      .getAnimations()
      .every((animation) => animation.playState !== "running" || animation.effect?.getTiming().iterations === Infinity),
  );
}

/** Buttons whose label contrast is checked: the library's own, enabled and labelled. Tabs, switches and triggers have roles. */
const checkedButtons = "button:not([role]):not([disabled]):not([data-disabled])";

/**
 * Checks every visible button label against its fill at 4.5:1, from a screenshot: axe can't read a gradient fill, so it
 * skips tinted buttons. With `pressed`, each button is held hovered and pressed first. Returns one line per failing label.
 */
export async function buttonContrast(page: Page, { pressed }: { pressed: boolean }): Promise<string[]> {
  const cdp = await page.context().newCDPSession(page);
  try {
    if (pressed) {
      await cdp.send("DOM.enable");
      await cdp.send("CSS.enable");
      const { root } = await cdp.send("DOM.getDocument", { depth: -1 });
      const { nodeIds } = await cdp.send("DOM.querySelectorAll", { nodeId: root.nodeId, selector: checkedButtons });
      for (const nodeId of nodeIds) await cdp.send("CSS.forcePseudoState", { nodeId, forcedPseudoClasses: ["hover", "active"] });
      await settle(page);
    }
    const screenshot = (await page.screenshot()).toString("base64");
    return await page.evaluate(
      async ([screenshot, selector]) => {
        const image = new Image();
        image.src = `data:image/png;base64,${screenshot}`;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const context = canvas.getContext("2d", { willReadFrequently: true })!;
        context.drawImage(image, 0, 0);
        const scale = image.width / innerWidth;
        const channel = (v: number) => ((v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
        const luminance = (c: ArrayLike<number>) => 0.2126 * channel(c[0]) + 0.7152 * channel(c[1]) + 0.0722 * channel(c[2]);
        const swatch = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
        const rgb = (css: string) => {
          swatch.clearRect(0, 0, 1, 1);
          swatch.fillStyle = css;
          swatch.fillRect(0, 0, 1, 1);
          return swatch.getImageData(0, 0, 1, 1).data;
        };
        const failures: string[] = [];
        for (const button of Array.from(document.querySelectorAll<HTMLElement>(selector))) {
          const label = button.textContent?.trim();
          const box = button.getBoundingClientRect();
          if (!label || box.top < 0 || box.left < 0 || box.bottom > innerHeight || box.right > innerWidth) continue;
          // Something on top, such as a dialog's backdrop, means the button isn't what's seen there.
          if (!button.contains(document.elementFromPoint(box.left + 4, box.top + box.height / 2))) continue;
          // The fill beside the label: inside the left padding, clear of the 1px edge, across the middle of the button.
          // An unpadded transparent button (such as variant="plain") has its first glyph at box.left and no fill of its
          // own, so resolve the nearest opaque ancestor background instead of sampling neighboring elements.
          const style = getComputedStyle(button);
          const unpaddedTransparent =
            parseFloat(style.paddingLeft) < 5 &&
            rgb(style.backgroundColor)[3] === 0 &&
            style.backgroundImage === "none";
          let surfaceRgb: ArrayLike<number>;
          if (unpaddedTransparent) {
            let ancestor: HTMLElement | null = button.parentElement;
            let bg = rgb(getComputedStyle(document.body).backgroundColor);
            while (ancestor) {
              const candidate = rgb(getComputedStyle(ancestor).backgroundColor);
              if (candidate[3] > 0) {
                bg = candidate;
                break;
              }
              ancestor = ancestor.parentElement;
            }
            surfaceRgb = bg;
          } else {
            const fill = [0, 0, 0];
            let count = 0;
            for (let y = box.top + box.height * 0.3; y < box.top + box.height * 0.7; y++) {
              for (let x = box.left + 2; x < box.left + 5; x++) {
                const pixel = context.getImageData(Math.round(x * scale), Math.round(y * scale), 1, 1).data;
                fill[0] += pixel[0];
                fill[1] += pixel[1];
                fill[2] += pixel[2];
                count++;
              }
            }
            surfaceRgb = fill.map((v) => v / count);
          }
          const a = luminance(surfaceRgb);
          const b = luminance(rgb(style.color));
          const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          if (ratio < 4.5) failures.push(`button "${label}": label contrast ${ratio.toFixed(1)}:1, under 4.5:1`);
        }
        return failures;
      },
      [screenshot, checkedButtons] as const,
    );
  } finally {
    await cdp.detach();
  }
}

/** Opens a story, in the light scheme unless asked for another; it returns why the story didn't render, if it didn't. */
export async function openStory(page: Page, base: string, id: string, scheme?: Scheme): Promise<string | undefined> {
  await page.emulateMedia({ colorScheme: scheme ?? "light" });
  await page.goto(`${base}?story=${encodeURIComponent(id)}${scheme ? `&scheme=${scheme}` : ""}`);
  await page.waitForSelector("body[data-story]", { state: "attached", timeout: 10_000 }).catch(() => undefined);
  const state = await page.evaluate(() => ({ story: document.body.dataset.story, error: document.body.dataset.error }));
  if (state.story === undefined) return "the story didn't finish rendering";
  if (state.story === "error") return state.error ?? "render failed";
  await settle(page);
  return undefined;
}

export async function audit(page: Page, { storyPage }: { storyPage: boolean }): Promise<Violation[]> {
  const builder = new AxeBuilder({ page });
  if (storyPage) builder.disableRules(storyPageRules);
  return (await builder.analyze()).violations;
}

export const isSerious = (v: Violation) => v.impact === "serious" || v.impact === "critical";

export const describeViolation = (v: Violation) =>
  `${v.impact} ${v.id}: ${v.help} (${v.nodes
    .slice(0, 3)
    .map((n) => n.target.join(" "))
    .join(", ")})`;
