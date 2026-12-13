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
  return page.evaluate(() => {
    const root = document.documentElement;
    const typography = document.createElement("div");
    typography.className = "sr-only";
    typography.innerHTML = `
      <p class="text-micro">Micro</p>
      <p class="text-caption">Caption</p>
      <p class="text-body">Body</p>
      <p class="text-title">Title</p>
      <p class="text-heading">Heading</p>
      <h3 class="text-h3">Subsection</h3>
      <h2 class="text-h2">Section</h2>
      <h1 class="text-h1">Page</h1>
    `;
    document.body.append(typography);
    const problems: string[] = [];
    function measure(selector: string, property: keyof CSSStyleDeclaration, expected: number, step: number) {
      const element = document.querySelector(selector);
      const actual = element ? String(getComputedStyle(element)[property]) : "missing";
      if (Math.abs(parseFloat(actual) - expected) > 0.02 || !actual.endsWith("px")) {
        problems.push(`${selector} ${String(property)} at ${step}px: expected ${expected}px, got ${actual}`);
      }
    }
    try {
      for (const size of [12, 13, 14, 15, 16, 18]) {
        const scale = size / 12;
        if (size !== 12) root.style.setProperty("--ui-text-scale", `calc(${size} / 12)`);
        measure("html", "fontSize", 16, size);
        measure(".text-switcher", "fontSize", 16, size);
        measure(".text-switcher", "height", 32, size);
        measure(".text-section-label", "fontSize", Math.min(13, 11 * scale), size);
        measure(".text-section-label", "minHeight", 24, size);
        measure(".sidebar-row", "fontSize", size, size);
        measure(".sidebar-row", "minHeight", 28, size);
        measure(".sidebar-disclosure-content .sidebar-row", "paddingInlineStart", 44, size);
        measure("footer .text-sidebar", "fontSize", size, size);
        measure(".size-sidebar-footer-icon", "width", Math.min(18, 14 * scale), size);
        measure(".size-sidebar-footer-avatar", "width", Math.min(24, 20 * scale), size);
        measure(".sr-only > .text-micro", "fontSize", 10 * scale, size);
        measure(".sr-only > .text-caption", "fontSize", 11 * scale, size);
        measure(".sr-only > .text-body", "fontSize", size, size);
        measure(".sr-only > .text-title", "fontSize", 14 * (1 + (scale - 1) * 0.75), size);
        measure(".sr-only > .text-heading", "fontSize", 16 * (1 + (scale - 1) * 0.75), size);
        measure(".sr-only > .text-h3", "fontSize", 16 * (1 + (scale - 1) * 0.75), size);
        measure(".sr-only > .text-h2", "fontSize", 20 * (1 + (scale - 1) * 0.6), size);
        measure(".sr-only > .text-h1", "fontSize", 26 * (1 + (scale - 1) * 0.6), size);
      }
      root.style.fontSize = "125%";
      for (const [size, scale, label, micro, icon, avatar] of [
        [9, "0.75", 13.75, 12.5, 17.5, 25],
        [12, "1", 13.75, 12.5, 17.5, 25],
        [18, "calc(18 / 12)", 16.25, 18.75, 22.5, 30],
      ] as const) {
        root.style.setProperty("--ui-text-scale", scale);
        measure("html", "fontSize", 20, size);
        measure(".text-switcher", "fontSize", 20, size);
        measure(".text-section-label", "fontSize", label, size);
        measure(".sr-only > .text-micro", "fontSize", micro, size);
        measure(".size-sidebar-footer-icon", "width", icon, size);
        measure(".size-sidebar-footer-avatar", "width", avatar, size);
      }
    } finally {
      root.style.removeProperty("font-size");
      root.style.removeProperty("--ui-text-scale");
      typography.remove();
    }
    return problems;
  });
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
