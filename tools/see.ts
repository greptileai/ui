#!/usr/bin/env bun
// Renders UI in a headless browser and reports what a person would see: a screenshot,
// accessibility problems (axe), and console errors.
//
// In an app:      bun see.ts [--click "<text>"]... [--mobile] [--strict] [--no-build]
//                 builds the app and opens its first page; --click clicks the first element with that
//                 text (buttons first), in order, e.g. to open a menu, dialog or panel before the screenshot.
// In the library: bun see.ts --story <component>/<Story> [--mobile] [--strict]
//                 renders one story from src/<layer>/<component>/<component>.stories.tsx, where <layer>
//                 is composites or primitives.
// --strict exits 1 on serious accessibility problems or console errors.
import AxeBuilder from "@axe-core/playwright";
import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { extname, join, resolve } from "node:path";
import { chromium } from "playwright";

type Violation = { id: string; impact?: string | null; help: string; nodes: { target: unknown[] }[] };

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const value = (name: string) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);
const clicks = args.flatMap((arg, i) => (arg === "--click" && args[i + 1] ? [args[i + 1]] : []));
const story = value("--story");
const root = process.cwd();
const outDir = join(root, ".see");
mkdirSync(outDir, { recursive: true });

/** Builds a one-story page with Vite and returns its output folder. */
async function buildStory(story: string): Promise<string> {
  const [component, name] = story.split("/");
  const layer = ["composites", "primitives"].find((dir) => existsSync(join(root, "src", dir, component, `${component}.stories.tsx`)));
  if (!component || !name || !layer) {
    console.error(`No story "${story}". Use --story <component>/<Story>, e.g. --story dialog/Open.`);
    process.exit(1);
  }
  const page = join(outDir, "story");
  rmSync(page, { recursive: true, force: true });
  mkdirSync(page, { recursive: true });
  writeFileSync(
    join(page, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${story}</title></head><body class="bg-surface text-ink p-8"><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`,
  );
  writeFileSync(join(page, "story.css"), `@import "../../src/tailwind.css";\n@source "../../src";\n`);
  writeFileSync(
    join(page, "main.tsx"),
    `import "./story.css";\nimport type { ReactNode } from "react";\nimport { createRoot } from "react-dom/client";\nimport * as stories from "../../src/${layer}/${component}/${component}.stories";\nconst story = (stories as Record<string, { render?: () => ReactNode }>)[${JSON.stringify(name)}];\nif (!story?.render) throw new Error("No story ${name} in ${component}.stories.tsx");\ncreateRoot(document.getElementById("root")!).render(story.render());\n`,
  );
  const { build } = await import("vite");
  const react = (await import("@vitejs/plugin-react")).default;
  const tailwindcss = (await import("@tailwindcss/vite")).default;
  const dist = join(page, "dist");
  await build({ root: page, logLevel: "error", plugins: [react(), tailwindcss()], build: { outDir: dist, emptyOutDir: true } });
  return dist;
}

let dist = join(root, "dist");
if (story) dist = await buildStory(story);
else if (!flag("--no-build")) execSync("npx vite build --logLevel error", { cwd: root, stdio: "inherit" });
if (!existsSync(join(dist, "index.html"))) {
  console.error("Nothing to show: no built page.");
  process.exit(1);
}

const types: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
};
const server = createServer((req, res) => {
  const path = resolve(dist, `.${decodeURIComponent((req.url ?? "/").split("?")[0])}`);
  const file = path.startsWith(dist) && existsSync(path) && extname(path) ? path : join(dist, "index.html");
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
});
await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
const { port } = server.address() as AddressInfo;

const browser = await chromium.launch();
const viewport = flag("--mobile") ? { width: 390, height: 844 } : { width: 1280, height: 800 };
const context = await browser.newContext({ viewport });
const page = await context.newPage();
const consoleErrors: string[] = [];
page.on("console", (message) => {
  if (message.type() === "error") consoleErrors.push(message.text());
});
page.on("pageerror", (error) => consoleErrors.push(error.message));

const results: string[] = [];
let screenshot = "";
let violations: Violation[] = [];
try {
  await page.goto(`http://127.0.0.1:${port}/`, { waitUntil: "networkidle" });
  for (const text of clicks) {
    const button = page.getByRole("button", { name: text, exact: false }).first();
    const target = (await button.count()) ? button : page.getByText(text, { exact: false }).first();
    try {
      await target.click({ timeout: 3000 });
      results.push(`clicked "${text}"`);
    } catch (error) {
      results.push(`couldn't click "${text}": ${String((error as Error).message).split("\n")[0]}`);
    }
    await page.waitForTimeout(500);
  }
  await page.waitForTimeout(300);
  const label = (story ?? (clicks.join("-") || "page")).replace(/[^a-z0-9]+/gi, "-").toLowerCase();
  screenshot = join(outDir, `${label}${flag("--mobile") ? "-mobile" : ""}.png`);
  await page.screenshot({ path: screenshot, fullPage: true });
  violations = (await new AxeBuilder({ page }).analyze()).violations;
} finally {
  await browser.close();
  server.close();
}

const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
const describe = (v: Violation) =>
  `\n  ${v.impact} ${v.id}: ${v.help} (${v.nodes
    .slice(0, 3)
    .map((n) => n.target.join(" "))
    .join(", ")})`;
for (const result of results) console.log(result);
console.log(`screenshot: ${screenshot}\n  Open it with your Read tool and look at it before you finish.`);
console.log(`accessibility: ${violations.length ? violations.map(describe).join("") : "no problems"}`);
console.log(`console errors: ${consoleErrors.length ? consoleErrors.map((e) => `\n  ${e}`).join("") : "none"}`);
if (flag("--strict") && (serious.length || consoleErrors.length)) process.exit(1);
