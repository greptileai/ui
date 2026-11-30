#!/usr/bin/env bun
// bun scripts/screenshots/report.ts <out> [--image-url <url>]
//
// Prints the comment for the results compare.ts wrote to <out>. Images link to <url>/<image>; the
// default, <out>/images, previews it locally.
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Scheme } from "../../tools/harness";
import { componentName } from "../component-doc";
import type { ComponentResult, Preview, Results, Shot, Shots, StoryResult } from "./compare";

/** Starts the comment, so each run finds and updates the one it posted before. */
export const marker = "<!-- ui-screenshots -->";
/** GitHub's limit on a comment's length is 65,536 characters; this leaves room for the closing notes. */
const limit = 64_000;
/** About the width of a pull request comment in CSS pixels; a wider image is scaled down to it. */
const rowWidth = 720;

type Status = "different" | "new" | "removed" | "same" | "failed";

const imageOf = (shot?: Shot) => (shot && "image" in shot ? shot.image : undefined);
const shotsOf = (shots?: Shots) => Object.values(shots ?? {});
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
/**
 * Text from a checkout (story, component and branch names, errors) made safe anywhere in the comment: one line, and
 * everything but letters, digits, spaces and hyphens as a character reference, so it can't become markdown, HTML, a
 * link or a table cell's end. GitHub finds mentions after decoding references, so a zero-width space follows each @.
 */
const text = (value: string) =>
  value.replace(/\s+/g, " ").replace(/[^A-Za-z0-9 -]/gu, (c) => (c === "@" ? "&#64;&#8203;" : `&#${c.codePointAt(0)};`));

export function statusOf({ before, after }: StoryResult, schemes: readonly Scheme[]): Status {
  if ([...shotsOf(before), ...shotsOf(after)].some((shot) => "error" in shot)) return "failed";
  if (!before) return "new";
  if (!after) return "removed";
  return schemes.some((scheme) => imageOf(before[scheme]) !== imageOf(after[scheme])) ? "different" : "same";
}

/**
 * Whether there's anything to show: a story that changed or didn't render, or a side that didn't build. A pull request
 * with nothing to see gets no comment.
 */
export const anyDifferent = (results: Results) =>
  Boolean(results.errors.before || results.errors.after) ||
  results.components.some((c) => c.stories.some((story) => statusOf(story, results.schemes) !== "same"));

/**
 * A story that looks different, is new or gone: one image, a row per color scheme it changed in and before and after
 * across. A story that didn't render gets its errors, and the image of any scheme that did render and changed.
 */
function compared(component: string, story: StoryResult, status: Status, url: string, schemes: readonly Scheme[]): string {
  const title = `**${text(story.name)}**`;
  if (status === "failed") {
    // Each error says where it happened, such as "after this change, in dark", so a reviewer can tell whether the pull
    // request caused it.
    const errors = (["before", "after"] as const).flatMap((side) => {
      const failed = schemes.flatMap((scheme) => {
        const shot = story[side]?.[scheme];
        return shot && "error" in shot ? [{ scheme, error: shot.error }] : [];
      });
      return [...new Set(failed.map((f) => f.error))].map((error) => {
        const where = failed.filter((f) => f.error === error).map((f) => f.scheme);
        return `${side} this change, in ${where.join(" and ")}: ${text(error)}`;
      });
    });
    const failed = `${title} · didn't render ${errors.join("; ")}`;
    return story.preview ? `${failed}\n\n${image(component, story.name, story.preview, url)}` : failed;
  }
  const preview = story.preview;
  const only = preview && preview.schemes.length < schemes.length ? ` in ${preview.schemes.join(" and ")} only` : "";
  const note = { different: `looks different${only}`, new: "new", removed: "removed", same: "" }[status];
  if (!preview) return `${title} · ${note}`;
  return `${title} · ${note}\n\n${image(component, story.name, preview, url)}`;
}

function image(component: string, story: string, preview: Preview, url: string): string {
  const alt = `${component} ${story}, before and after`;
  return `<img src="${url}/${preview.image}" width="${Math.min(preview.width, rowWidth)}" alt="${text(alt)}">`;
}

function summaryOf(stories: { status: Status }[]): string {
  const count = (status: Status) => stories.filter((s) => s.status === status).length;
  if (count("new") === stories.length) return "new";
  if (count("removed") === stories.length) return "removed";
  return [
    count("different") &&
      `${count("different")} of ${plural(stories.length, "story", "stories")} ${count("different") === 1 ? "looks" : "look"} different`,
    count("new") && `${count("new")} new`,
    count("removed") && `${count("removed")} removed`,
    count("failed") && `${count("failed")} didn't render`,
  ]
    .filter(Boolean)
    .join(", ");
}

/** A component's stories that changed; the ones that look the same are left out. */
function section(component: ComponentResult, schemes: readonly Scheme[], url: string): string {
  const name = componentName(component.name);
  const stories = component.stories.map((story) => ({ story, status: statusOf(story, schemes) }));
  const shown = stories.filter((s) => s.status !== "same");
  return [`### ${text(name)} · ${summaryOf(stories)}`, ...shown.map((s) => compared(name, s.story, s.status, url, schemes))].join("\n\n");
}

/** Keeps the sections that fit in what's left of the limit, in order. */
function fit(sections: string[], room: number): string[] {
  const kept: string[] = [];
  for (const s of sections) {
    if (s.length + 2 > room) break;
    kept.push(s);
    room -= s.length + 2;
  }
  return kept;
}

/**
 * The comment for a pull request: one image for each story it changes the look of, and none for the rest. Components whose own files changed come first; those that changed only through a shared file, such as the
 * theme, fold into one collapsed section unless nothing changed directly.
 */
export function report(results: Results, url: string, runUrl?: string): string {
  const { schemes } = results;
  const changed = results.components.filter((c) => c.stories.some((story) => statusOf(story, schemes) !== "same"));
  // A component with no stories here didn't render on either side, so it isn't the same either.
  const same = results.components.filter((c) => c.stories.length && !changed.includes(c));
  // A results.json without `direct` predates it: treat every component as direct.
  let direct = changed.filter((c) => c.direct !== false);
  let shared = changed.filter((c) => c.direct === false);
  if (!direct.length) [direct, shared] = [shared, []];

  const run = runUrl ? `[the workflow run](${runUrl})` : "the workflow run";
  const intro = [
    marker,
    "## Screenshots",
    changed.length
      ? `The stories this pull request changes the look of, one image each: before and after across, a row per color scheme that changed, and what changed boxed. **Before** is ${text(results.base)}; **after** is ${text(results.head)}.`
      : results.errors.before || results.errors.after
        ? "No story rendered."
        : "No story looks different.",
    ...(["before", "after"] as const).flatMap((side) =>
      results.errors[side] ? [`> [!WARNING]\n> Couldn't render the stories ${side} this change: ${text(results.errors[side])}`] : [],
    ),
  ].join("\n\n");
  const sameNote = same.length ? `Rendered too, and look the same: ${same.map((c) => text(componentName(c.name))).join(", ")}.` : "";
  const outro = `<sub>Rendered by ${run}. To see one story locally: \`bun run see --story <component>/<Story> --dark\`.</sub>`;

  const sections = [...direct, ...shared].map((c) => section(c, schemes, url));
  const kept = fit(sections, limit - intro.length - sameNote.length - outro.length - 1_000);
  const keptDirect = kept.slice(0, direct.length);
  const keptShared = kept.slice(direct.length);
  const sharedNames = shared.map((c) => text(componentName(c.name))).join(", ");
  const sharedBlock = keptShared.length
    ? `<details>\n<summary>Through shared files such as the theme, ${plural(shared.length, "more component looks", "more components look")} different: ${sharedNames}</summary>\n\n${keptShared.join("\n\n")}\n\n</details>`
    : "";
  const rest = sections.length - kept.length;
  const cut = rest ? `${plural(rest, "more component", "more components")} didn't fit in a comment: their images are in ${run}'s artifact.` : "";
  return [intro, ...keptDirect, sharedBlock, cut, sameNote, outro].filter(Boolean).join("\n\n");
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const out = args[0];
  if (!out) {
    console.error("Usage: bun scripts/screenshots/report.ts <out> [--image-url <url>]");
    process.exit(1);
  }
  const results: Results = JSON.parse(readFileSync(join(out, "results.json"), "utf8"));
  const at = args.indexOf("--image-url");
  console.log(report(results, at === -1 ? resolve(out, "images") : args[at + 1]));
}
