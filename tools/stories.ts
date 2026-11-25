#!/usr/bin/env bun
// Renders every story of every component in one headless browser and fails on a render error, a console error,
// or a serious or critical accessibility problem. Stories with `parameters.viewport.defaultViewport: "mobile"`
// render at phone width (390px).
//
//   bun tools/stories.ts [<component>...]    only the named components, such as `dialog menu`
import { chromium, type Browser } from "playwright";
import { audit, buildStoryPage, describeViolation, isSerious, listStories, openStory, serve, viewports, watchErrors, type StoryEntry } from "./harness";

const root = process.cwd();
const only = process.argv.slice(2);
const stories = (await listStories(root)).filter((s) => !only.length || only.includes(s.id.split("/")[0]));
if (!stories.length) {
  console.error(only.length ? `No stories for ${only.join(", ")}.` : "No stories found in src/composites or src/primitives.");
  process.exit(1);
}

const dist = await buildStoryPage(root);
const server = await serve(dist);
const browser = await chromium.launch();
const failures: string[] = [];

/** One page per worker; each story gets a fresh load so state from the last one can't leak in. */
async function worker(browser: Browser, queue: StoryEntry[]) {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = watchErrors(page);
  for (let story = queue.shift(); story; story = queue.shift()) {
    errors.length = 0;
    await page.setViewportSize(viewports[story.viewport]);
    const problems: string[] = [];
    const renderError = await openStory(page, server.url, story.id);
    if (renderError) problems.push(`render error: ${renderError}`);
    else problems.push(...(await audit(page, { storyPage: true })).filter(isSerious).map(describeViolation));
    problems.push(...new Set(errors.map((e) => `console error: ${e.split("\n")[0]}`)));
    if (problems.length) failures.push(`${story.id}${story.viewport === "mobile" ? " (mobile)" : ""}\n    ${problems.join("\n    ")}`);
  }
  await context.close();
}

try {
  const queue = [...stories];
  await Promise.all(Array.from({ length: 4 }, () => worker(browser, queue)));
} finally {
  await browser.close();
  server.close();
}

if (failures.length) {
  console.error(`stories: ${failures.length} of ${stories.length} failed\n  ${failures.join("\n  ")}`);
  console.error("\nLook at one with `bun run see --story <component>/<Story>`.");
  process.exit(1);
}
console.log(`stories: ${stories.length} rendered, no errors or serious accessibility problems`);
