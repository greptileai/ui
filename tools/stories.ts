#!/usr/bin/env bun
// bun tools/stories.ts [<component>...]   renders every story, or only the named components' stories, such as `dialog menu`
import { chromium, type Browser, type Page } from "playwright";
import { audit, buildStoryPage, buttonContrast, describeViolation, isSerious, listStories, openStory, schemes, serve, viewports, watchErrors, type Scheme, type StoryEntry } from "./harness";

const root = process.cwd();
const only = process.argv.slice(2);
const stories = (await listStories(root)).filter((s) => !only.length || only.includes(s.id.split("/")[0]));
if (!stories.length) {
  console.error(only.length ? `No stories for ${only.join(", ")}.` : "No stories found in src/composites, src/primitives or src/studio.");
  process.exit(1);
}

const dist = await buildStoryPage(root);
const server = await serve(dist);
const browser = await chromium.launch();
const failures: string[] = [];

async function sidebarFontSizes(page: Page): Promise<string[]> {
  const label = await page.getByRole("button", { name: "Code, switch product" }).getByText("Code", { exact: true }).elementHandle();
  return page.getByRole("link", { name: "Fix the checkout retry loop" }).evaluate((row, label) => {
    const root = document.documentElement;
    const problems: string[] = [];
    try {
      for (const size of [12, 14, 16, 18]) {
        root.style.fontSize = size === 14 ? "" : `calc(${size} / 14 * 100%)`;
        const actual = getComputedStyle(row).fontSize;
        if (actual !== `${size}px`) problems.push(`sidebar row font size: expected ${size}px, got ${actual}`);
        const switcherSize = getComputedStyle(label).fontSize;
        if (switcherSize !== "16px") problems.push(`sidebar switcher at Appearance size ${size}: expected 16px, got ${switcherSize}`);
      }
    } finally {
      root.style.removeProperty("font-size");
    }
    return problems;
  }, label);
}

async function worker(browser: Browser, queue: (StoryEntry & { scheme: Scheme })[]) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = watchErrors(page);
  for (let story = queue.shift(); story; story = queue.shift()) {
    errors.length = 0;
    await page.setViewportSize(viewports[story.viewport]);
    const problems: string[] = [];
    const renderError = await openStory(page, server.url, story.id, story.scheme);
    if (renderError) problems.push(`render error: ${renderError}`);
    else {
      if (story.id === "sidebar/Default") problems.push(...(await sidebarFontSizes(page)));
      problems.push(...(await audit(page, { storyPage: true })).filter(isSerious).map(describeViolation));
      problems.push(...(await buttonContrast(page, { pressed: false })));
      problems.push(...(await buttonContrast(page, { pressed: true })).map((p) => `${p}, pressed`));
      if (story.play) {
        try {
          await story.play(page);
        } catch (error) {
          problems.push(`interaction error: ${String(error)}`);
        }
      }
    }
    problems.push(...new Set(errors.map((e) => `console error: ${e.split("\n")[0]}`)));
    if (problems.length) failures.push(`${story.id} (${story.scheme}${story.viewport === "mobile" ? ", mobile" : ""})\n    ${problems.join("\n    ")}`);
  }
  await context.close();
}

try {
  const queue = stories.flatMap((story) => schemes.map((scheme) => ({ ...story, scheme })));
  await Promise.all(Array.from({ length: 4 }, () => worker(browser, queue)));
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`stories: ${failures.length} of ${stories.length * schemes.length} renders failed\n  ${failures.join("\n  ")}`);
  console.error("\nLook at one with `bun run see --story <component>/<Story>`, adding `--dark` for a dark failure.");
  process.exit(1);
}
console.log(`stories: ${stories.length} rendered in light and dark, no errors, serious accessibility problems or unreadable button labels`);
