// What see.ts and stories.ts share: the story page, a static file server, and the steps that check a rendered page.
import AxeBuilder from "@axe-core/playwright";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, relative, resolve } from "node:path";
import type { Page } from "playwright";

export type Violation = { id: string; impact?: string | null; help: string; nodes: { target: unknown[] }[] };
export type Viewport = "desktop" | "mobile";
export type StoryEntry = { id: string; viewport: Viewport };

export const viewports = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } } as const;

/** axe rules the story page causes rather than the component: portaled overlays sit outside its one landmark. */
const storyPageRules = ["region", "page-has-heading-one", "landmark-one-main"];
const storyDirs = ["composites", "primitives"];

/** Each component's stories file, as `[component, path]`, composites first. */
function storyFiles(root: string): [string, string][] {
  return storyDirs.flatMap((dir) => {
    const base = join(root, "src", dir);
    return (existsSync(base) ? readdirSync(base).sort() : [])
      .map((component): [string, string] => [component, join(base, component, `${component}.stories.tsx`)])
      .filter(([, file]) => existsSync(file));
  });
}

/** Every story in the library, as `<component>/<Story>`, with the viewport its `parameters` ask for. */
export async function listStories(root: string): Promise<StoryEntry[]> {
  const entries: StoryEntry[] = [];
  for (const [component, file] of storyFiles(root)) {
    const stories: Record<string, { parameters?: { viewport?: { defaultViewport?: string } } }> = await import(file);
    for (const [name, story] of Object.entries(stories)) {
      if (name !== "default") entries.push({ id: `${component}/${name}`, viewport: storyViewport(story) });
    }
  }
  return entries;
}

export function storyViewport(story: { parameters?: { viewport?: { defaultViewport?: string } } } | undefined): Viewport {
  return story?.parameters?.viewport?.defaultViewport === "mobile" ? "mobile" : "desktop";
}

/**
 * Builds one page that renders any story, chosen by `?story=<component>/<Story>`, with Bun's bundler and the
 * Tailwind plugin, and returns its output folder. Each story sits in a `<main>` with a visually hidden `<h1>`, like a
 * real page.
 */
export async function buildStoryPage(root: string): Promise<string> {
  const page = join(root, ".see", "stories");
  rmSync(page, { recursive: true, force: true });
  mkdirSync(page, { recursive: true });
  writeFileSync(
    join(page, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Story</title><link rel="stylesheet" href="./stories.css"></head><body class="bg-surface text-ink p-8"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`,
  );
  // Imported the way an app imports it: Tailwind with its defaults, then the library's theme.
  writeFileSync(join(page, "stories.css"), `@import "tailwindcss";\n@import "../../src/theme.css";\n`);
  const files = storyFiles(root);
  writeFileSync(
    join(page, "main.tsx"),
    `import { StrictMode, useEffect, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
${files.map(([, file], i) => `import * as stories${i} from ${JSON.stringify(relative(page, file).replace(/\.tsx$/, ""))};`).join("\n")}

type Story = { render?: () => ReactNode };
const modules: Record<string, Record<string, Story>> = { ${files.map(([component], i) => `${JSON.stringify(component)}: stories${i}`).join(", ")} };
const id = new URLSearchParams(location.search).get("story") ?? "";
const [component, name] = id.split("/");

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
  const dist = join(page, "dist");
  await bundle(join(page, "index.html"), dist);
  return dist;
}

/** Bundles a page with Bun and the Tailwind plugin, as a development build so React's warnings reach the console. */
export async function bundle(html: string, outdir: string): Promise<void> {
  // Only the library builds pages, so the plugin is a devDependency loaded here rather than at the top.
  const tailwind = (await import("bun-plugin-tailwind")).default;
  const result = await Bun.build({
    entrypoints: [html],
    outdir,
    plugins: [tailwind],
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
  });
  if (!result.success) throw new AggregateError(result.logs, `Couldn't build ${html}`);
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
    if (!existsSync(file)) return void res.writeHead(404).end();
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
