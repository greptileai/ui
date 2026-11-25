// What see.ts and stories.ts share: the story page, a static file server, and the steps that check a rendered page.
import AxeBuilder from "@axe-core/playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, resolve } from "node:path";
import type { Page } from "playwright";

export type Violation = { id: string; impact?: string | null; help: string; nodes: { target: unknown[] }[] };
export type Viewport = "desktop" | "mobile";
export type StoryEntry = { id: string; viewport: Viewport };

export const viewports = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } } as const;

/** axe rules the story page causes rather than the component: portaled overlays sit outside its one landmark. */
const storyHarnessRules = ["region", "page-has-heading-one", "landmark-one-main"];
const storyDirs = ["composites", "primitives"];

/** Every story in the library, as `<component>/<Story>`, with the viewport its `parameters` ask for. */
export async function listStories(root: string): Promise<StoryEntry[]> {
  const entries: StoryEntry[] = [];
  for (const dir of storyDirs) {
    const base = join(root, "src", dir);
    for (const component of existsSync(base) ? readdirSync(base).sort() : []) {
      const file = join(base, component, `${component}.stories.tsx`);
      if (!existsSync(file)) continue;
      const stories: Record<string, { parameters?: { viewport?: { defaultViewport?: string } } }> = await import(file);
      for (const [name, story] of Object.entries(stories)) {
        if (name === "default") continue;
        entries.push({ id: `${component}/${name}`, viewport: storyViewport(story) });
      }
    }
  }
  return entries;
}

export function storyViewport(story: { parameters?: { viewport?: { defaultViewport?: string } } } | undefined): Viewport {
  return story?.parameters?.viewport?.defaultViewport === "mobile" ? "mobile" : "desktop";
}

/**
 * Builds one page that renders any story, chosen by `?story=<component>/<Story>`, and returns its output folder.
 * It's a development build, so React's warnings reach the console. Each story sits in a `<main>` with a
 * visually hidden `<h1>`, like a real page.
 */
export async function buildStories(root: string): Promise<string> {
  const page = join(root, ".see", "stories");
  rmSync(page, { recursive: true, force: true });
  mkdirSync(page, { recursive: true });
  writeFileSync(
    join(page, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Story</title></head><body class="bg-surface text-ink p-8"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`,
  );
  writeFileSync(join(page, "stories.css"), `@import "../../src/tailwind.css";\n`);
  writeFileSync(
    join(page, "main.tsx"),
    `import "./stories.css";
import { StrictMode, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";

type Story = { render?: () => ReactNode };
const modules = import.meta.glob(${JSON.stringify(storyDirs.map((dir) => `../../src/${dir}/*/*.stories.tsx`))});
const id = new URLSearchParams(location.search).get("story") ?? "";
const [component, name] = id.split("/");
const file = Object.keys(modules).find((path) => path.endsWith(\`/\${component}/\${component}.stories.tsx\`));

function fail(error: unknown) {
  document.body.dataset.story = "error";
  document.body.dataset.error = error instanceof Error ? error.message : String(error);
}
addEventListener("error", (event) => fail(event.error ?? event.message));
addEventListener("unhandledrejection", (event) => fail(event.reason));

/** Renders the story inside React, so a throw reaches onUncaughtError, and marks the page ready once it commits. */
function View({ story }: { story: Required<Story> }) {
  useEffect(() => { document.body.dataset.story ??= "ready"; }, []);
  return story.render();
}

const stories = file ? ((await modules[file]()) as Record<string, Story>) : {};
const story = stories[name];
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
  const previous = process.env.NODE_ENV;
  process.env.NODE_ENV = "development";
  try {
    const { build } = await import("vite");
    const react = (await import("@vitejs/plugin-react")).default;
    const tailwindcss = (await import("@tailwindcss/vite")).default;
    const dist = join(page, "dist");
    await build({
      root: page,
      logLevel: "error",
      mode: "development",
      plugins: [react(), tailwindcss()],
      build: { outDir: dist, emptyOutDir: true, minify: false, target: "es2022" },
    });
    return dist;
  } finally {
    process.env.NODE_ENV = previous;
  }
}

const types: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

/** Serves a static build, falling back to its index.html so client-side routes load. */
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

/** Collects console errors and uncaught exceptions from a page. */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

/** Waits until enter transitions have run: Base UI starts them a frame after mount, so wait two frames first. */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
  await page.waitForFunction(() => document.getAnimations().every((animation) => animation.playState !== "running"));
}

/** Opens one story on the story page and reports a render failure, if any. */
export async function openStory(page: Page, base: string, id: string): Promise<string | undefined> {
  await page.goto(`${base}?story=${encodeURIComponent(id)}`);
  await page.waitForSelector("body[data-story]", { state: "attached", timeout: 10_000 }).catch(() => undefined);
  const state = await page.evaluate(() => ({ story: document.body.dataset.story, error: document.body.dataset.error }));
  if (state.story === undefined) return "the story didn't finish rendering";
  if (state.story === "error") return state.error ?? "render failed";
  await settle(page);
  return undefined;
}

export async function audit(page: Page, { story }: { story: boolean }): Promise<Violation[]> {
  const builder = new AxeBuilder({ page });
  if (story) builder.disableRules(storyHarnessRules);
  return (await builder.analyze()).violations;
}

export const isSerious = (v: Violation) => v.impact === "serious" || v.impact === "critical";

export const describeViolation = (v: Violation) =>
  `${v.impact} ${v.id}: ${v.help} (${v.nodes
    .slice(0, 3)
    .map((n) => n.target.join(" "))
    .join(", ")})`;
