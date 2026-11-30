#!/usr/bin/env bun
// Renders UI in a headless browser and reports what a person would see: a screenshot,
// accessibility problems (axe), and console errors.
//
// A running app:    see --url <url>      any server: next dev, next start, another dev server, a preview deploy
// A static build:   see [--dist <dir>]   serves the folder an SPA's own build wrote (default dist/); it builds nothing
// In the library:   see --story <component>/<Story>
//                   renders one story from src/<layer>/<component>/<component>.stories.tsx at the viewport
//                   it asks for
//
// --click "<text>"  clicks the first element with that text (buttons first), in order, e.g. to open a menu,
//                   dialog or panel before the screenshot. Repeatable.
// --mobile          a phone-sized viewport (390px wide)
// --dark            the dark color scheme: a story's page root gets the `scheme-dark` class, and an app sees
//                   prefers-color-scheme: dark
// --strict          exits 1 on serious accessibility problems or console errors
import { existsSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright";
import { audit, buildStoryPage, describeViolation, isSerious, openStory, serve, settle, storyViewport, viewports, watchErrors, type Violation } from "./harness";

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(name);
const lastValue = (name: string) => (args.includes(name) ? args[args.lastIndexOf(name) + 1] : undefined);
const clicks = args.flatMap((arg, i) => (arg === "--click" && args[i + 1] ? [args[i + 1]] : []));
const story = lastValue("--story");
const url = lastValue("--url");
const root = process.cwd();
const outDir = join(root, ".see");
mkdirSync(outDir, { recursive: true });

let target = url;
let close = () => {};
let viewport = flag("--mobile") ? viewports.mobile : viewports.desktop;
const scheme = flag("--dark") ? "dark" : undefined;

if (story) {
  const [component, name] = story.split("/");
  const layer = ["composites", "primitives", "studio"].find((dir) => existsSync(join(root, "src", dir, component ?? "", `${component}.stories.tsx`)));
  if (!component || !name || !layer) {
    console.error(`No story "${story}". Use --story <component>/<Story>, e.g. --story dialog/Open.`);
    process.exit(1);
  }
  const stories = await import(join(root, "src", layer, component, `${component}.stories.tsx`));
  if (!flag("--mobile")) viewport = viewports[storyViewport(stories[name])];
  const server = await serve(await buildStoryPage(root));
  target = server.url;
  close = server.close;
} else if (!url) {
  const dir = resolve(root, lastValue("--dist") ?? "dist");
  if (!existsSync(join(dir, "index.html"))) {
    console.error(
      `Nothing to show: no index.html in ${dir}.\n` +
        "Build the app first, or pass --url for a running one, such as --url http://localhost:3000 for `next dev`.",
    );
    process.exit(1);
  }
  const server = await serve(dir);
  target = server.url;
  close = server.close;
}

const browser = await chromium.launch();
const page = await (await browser.newContext({ viewport, colorScheme: scheme })).newPage();
const consoleErrors = watchErrors(page);
const results: string[] = [];
let screenshot = "";
let violations: Violation[] = [];
try {
  if (story) {
    const error = await openStory(page, target!, story, scheme);
    if (error) consoleErrors.push(`render error: ${error}`);
  } else {
    const loaded = await page.goto(target!, { waitUntil: "load" }).catch((error: Error) => error);
    if (loaded instanceof Error) {
      console.error(`Couldn't open ${target}: ${loaded.message.split("\n")[0]}\nStart the app first (such as \`bun run dev\`), or pass --url with the address it runs on.`);
      process.exit(1);
    }
    await settle(page);
  }
  for (const text of clicks) {
    const button = page.getByRole("button", { name: text, exact: false }).first();
    const element = (await button.count()) ? button : page.getByText(text, { exact: false }).first();
    try {
      await element.click({ timeout: 3000 });
      results.push(`clicked "${text}"`);
    } catch (error) {
      results.push(`couldn't click "${text}": ${String((error as Error).message).split("\n")[0]}`);
    }
    await settle(page);
  }
  const name = story ?? (url ? new URL(url).pathname.replace(/^\/$/, "page") : "page");
  const label = [name, ...clicks].join("-").replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase();
  screenshot = join(outDir, `${label}${viewport === viewports.mobile ? "-mobile" : ""}${scheme ? `-${scheme}` : ""}.png`);
  await page.screenshot({ path: screenshot, fullPage: true });
  violations = await audit(page, { storyPage: Boolean(story) });
} finally {
  await browser.close();
  close();
}

for (const result of results) console.log(result);
console.log(`screenshot: ${screenshot}\n  Open it with your Read tool and look at it before you finish.`);
console.log(`accessibility: ${violations.length ? violations.map((v) => `\n  ${describeViolation(v)}`).join("") : "no problems"}`);
console.log(`console errors: ${consoleErrors.length ? [...new Set(consoleErrors)].map((e) => `\n  ${e}`).join("") : "none"}`);
if (flag("--strict") && (violations.some(isSerious) || consoleErrors.length)) process.exit(1);
