#!/usr/bin/env bun
// bun scripts/screenshots/compare.ts <before> <after> <out> [--base <label>] [--head <label>]
//
// Screenshots every story of the components that differ between two checkouts of the library (see affected.ts), in
// every color scheme, at the viewport each story asks for, and for each story that changed, one preview image of the
// change (see preview.ts). It writes <out>/images/<hash>.png and <out>/results.json, which report.ts turns into the
// comment. Both checkouts render with this checkout's harness, in one
// browser, so only the components can differ. --base and --head name the checkouts in the comment, such as
// "main at 1a2b3c4" and "this pull request at 5d6e7f8, merged into main".
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium, type Browser, type Page } from "playwright";
import { buildStoryPage, listStories, openStory, schemes, serve, viewports, type Scheme } from "../../tools/harness";
import { affected, type Affected } from "./affected";
import { preview } from "./preview";

export type Shot = { image: string; width: number } | { error: string };
export type Shots = Partial<Record<Scheme, Shot>>;
/** One image of a changed story: a row per scheme it changed in, before and after across. */
export type Preview = { image: string; width: number; schemes: Scheme[]; changed: number };
export type StoryResult = { name: string; before?: Shots; after?: Shots; preview?: Preview };
export type ComponentResult = Affected & { stories: StoryResult[] };
export type Results = {
  base: string;
  head: string;
  schemes: readonly Scheme[];
  components: ComponentResult[];
  /** Why a whole side couldn't render, such as a build error. */
  errors: { before?: string; after?: string };
};

/** The story page's device pixel ratio, so thin borders and text stay sharp when GitHub scales an image down. */
const scale = 2;
const workers = 4;

type Task = { id: string; viewport: keyof typeof viewports; scheme: Scheme };

/**
 * The area to keep: from the page's top-left corner to the furthest point anything paints, plus the page's own
 * padding. Text counts unless it's clipped to a 1px box (visually hidden); an element counts when it paints a box
 * (a background, border, shadow, outline or replaced content). Fixed overlays such as a scrim cover the viewport.
 */
async function paintedArea(page: Page): Promise<{ width: number; height: number }> {
  return page.evaluate(() => {
    let right = 0;
    let bottom = 0;
    const include = (r: DOMRect, spread = 0) => {
      if (r.width <= 0 || r.height <= 0) return;
      right = Math.max(right, r.right + spread + scrollX);
      bottom = Math.max(bottom, r.bottom + spread + scrollY);
    };
    const visible = (el: Element) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    const replaced = new Set(["IMG", "svg", "INPUT", "TEXTAREA", "SELECT", "CANVAS", "VIDEO", "IFRAME", "HR"]);
    const range = document.createRange();
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (node instanceof Text) {
        const parent = node.parentElement;
        if (!node.data.trim() || !parent || !visible(parent)) continue;
        const box = parent.getBoundingClientRect();
        if (box.width <= 1 || box.height <= 1) continue;
        range.selectNodeContents(node);
        include(range.getBoundingClientRect());
        continue;
      }
      const el = node as Element;
      if (el.tagName === "SCRIPT" || el.tagName === "STYLE" || !visible(el)) continue;
      const s = getComputedStyle(el);
      const border = (["Top", "Right", "Bottom", "Left"] as const).some(
        (side) => parseFloat(s[`border${side}Width`]) > 0 && s[`border${side}Style`] !== "none",
      );
      const fill = !/^transparent$|,\s*0\)$|\/\s*0\)$/.test(s.backgroundColor) || s.backgroundImage !== "none";
      const outline = s.outlineStyle !== "none" ? parseFloat(s.outlineWidth) + Math.max(0, parseFloat(s.outlineOffset)) : 0;
      if (s.boxShadow !== "none") include(el.getBoundingClientRect(), 24);
      if (outline > 0) include(el.getBoundingClientRect(), outline);
      if (replaced.has(el.tagName) || border || fill) include(el.getBoundingClientRect());
    }
    const root = document.documentElement;
    const padding = parseFloat(getComputedStyle(document.body).paddingRight) || 0;
    if (!right || !bottom) return { width: innerWidth, height: innerHeight };
    return {
      width: Math.ceil(Math.min(right + padding, Math.max(root.scrollWidth, innerWidth))),
      height: Math.ceil(Math.min(bottom + padding, Math.max(root.scrollHeight, innerHeight))),
    };
  });
}

function save(images: string, png: Buffer): string {
  const image = `${createHash("sha256").update(png).digest("hex").slice(0, 20)}.png`;
  writeFileSync(join(images, image), png);
  return image;
}

async function shoot(page: Page, base: string, task: Task, images: string): Promise<Shot> {
  await page.setViewportSize(viewports[task.viewport]);
  const error = await openStory(page, base, task.id, task.scheme);
  if (error) return { error };
  await page.evaluate(() => document.fonts.ready);
  const { width, height } = await paintedArea(page);
  const png = await page.screenshot({ clip: { x: 0, y: 0, width, height }, fullPage: true, animations: "disabled" });
  return { image: save(images, png), width };
}

/**
 * The preview of a story that looks different, is new or is gone: a row for each scheme it changed in, before and
 * after across. A scheme that didn't render on either side gets no row, so the others still show. None for a story
 * that looks the same or rendered in no scheme.
 */
async function previewOf(page: Page, story: StoryResult, images: string): Promise<Preview | undefined> {
  const failed = (s: Scheme) => [story.before?.[s], story.after?.[s]].some((shot) => shot && "error" in shot);
  const image = (shots: Shots | undefined, scheme: Scheme) => {
    const shot = shots?.[scheme];
    return shot && "image" in shot ? shot.image : undefined;
  };
  const changed = schemes.filter((s) => !failed(s) && image(story.before, s) !== image(story.after, s));
  if (!changed.length) return undefined;
  const read = (name?: string) => (name ? readFileSync(join(images, name)) : undefined);
  const rows = changed.map((s) => ({ label: s[0].toUpperCase() + s.slice(1), before: read(image(story.before, s)), after: read(image(story.after, s)) }));
  const made = await preview(page, rows);
  return { image: save(images, made.png), width: made.width, schemes: changed, changed: made.changed };
}

/** Screenshots each story of the given components in one checkout, keyed by component, then story, then scheme. */
async function capture(browser: Browser, root: string, wanted: Set<string>, images: string) {
  const stories = (await listStories(root)).filter((s) => wanted.has(s.id.split("/")[0]));
  const shots = new Map<string, Shots>(stories.map((s) => [s.id, {}]));
  if (!stories.length) return shots;
  const server = await serve(await buildStoryPage(root));
  const context = await browser.newContext({ deviceScaleFactor: scale });
  const queue: Task[] = stories.flatMap((s) => schemes.map((scheme) => ({ ...s, scheme })));
  try {
    await Promise.all(
      Array.from({ length: workers }, async () => {
        const page = await context.newPage();
        for (let task = queue.shift(); task; task = queue.shift()) {
          const shot = await shoot(page, server.url, task, images).catch((e: Error) => ({ error: e.message.split("\n")[0] }));
          shots.get(task.id)![task.scheme] = shot;
        }
      }),
    );
  } finally {
    await context.close();
    server.close();
  }
  return shots;
}

function flag(args: string[], name: string) {
  const i = args.indexOf(name);
  return i === -1 ? undefined : args[i + 1];
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const [before, after, out] = args.filter((arg, i) => !arg.startsWith("--") && !args[i - 1]?.startsWith("--")).map((p) => resolve(p));
  if (!before || !after || !out) {
    console.error("Usage: bun scripts/screenshots/compare.ts <before> <after> <out> [--base <label>] [--head <label>]");
    process.exit(1);
  }
  const images = join(out, "images");
  rmSync(out, { recursive: true, force: true });
  mkdirSync(images, { recursive: true });

  const changed = affected(before, after);
  const results: Results = {
    base: flag(args, "--base") ?? "before",
    head: flag(args, "--head") ?? "after",
    schemes,
    components: [],
    errors: {},
  };
  if (changed.length) {
    const wanted = new Set(changed.map((c) => c.name));
    const browser = await chromium.launch();
    const sides: Record<"before" | "after", Map<string, Shots>> = { before: new Map(), after: new Map() };
    try {
      for (const [side, root] of [["before", before], ["after", after]] as const) {
        sides[side] = await capture(browser, root, wanted, images).catch((e: Error) => {
          results.errors[side] = e.message.split("\n")[0];
          return new Map();
        });
      }
      // A side that couldn't build has no stories to list, so mark the other side's as failed there rather than new.
      for (const [side, other] of [["before", "after"], ["after", "before"]] as const) {
        const error = results.errors[side];
        if (error) for (const id of sides[other].keys()) sides[side].set(id, Object.fromEntries(schemes.map((s) => [s, { error }])));
      }
      const page = await browser.newPage();
      for (const component of changed) {
        const names = [...sides.after.keys(), ...sides.before.keys()]
          .filter((id) => id.startsWith(`${component.name}/`))
          .map((id) => id.slice(component.name.length + 1));
        const stories: StoryResult[] = [];
        for (const name of new Set(names)) {
          const id = `${component.name}/${name}`;
          const story: StoryResult = { name, before: sides.before.get(id), after: sides.after.get(id) };
          story.preview = await previewOf(page, story, images);
          stories.push(story);
        }
        results.components.push({ ...component, stories });
      }
    } finally {
      await browser.close();
    }
  }
  writeFileSync(join(out, "results.json"), `${JSON.stringify(results, null, 2)}\n`);
  console.log(
    changed.length
      ? `screenshots: ${changed.map((c) => c.name).join(", ")} in ${join(out, "images")}`
      : "screenshots: no component changed",
  );
}
