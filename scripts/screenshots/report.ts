#!/usr/bin/env bun
// bun scripts/screenshots/report.ts <out> [--image-url <url>]
//
// Prints the before-and-after comment for the results compare.ts wrote to <out>. Images link to <url>/<image>; the
// default, <out>/images, previews it locally.
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import type { Scheme } from "../../tools/harness";
import { componentName } from "../component-doc";
import type { ComponentResult, Results, Shot, Shots, StoryResult } from "./compare";

/** Starts the comment, so each run finds and updates the one it posted before. */
export const marker = "<!-- ui-screenshots -->";
/** GitHub's limit on a comment's length is 65,536 characters; this leaves room for the closing notes. */
const limit = 64_000;
/** About the width of a pull request comment in CSS pixels. Images in one table row share it. */
const rowWidth = 720;

type Status = "different" | "new" | "removed" | "same" | "failed";
type Row = { label: string; scheme: Scheme };

const imageOf = (shot?: Shot) => (shot && "image" in shot ? shot.image : undefined);
const shotsOf = (shots?: Shots) => Object.values(shots ?? {});
const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);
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

/** Whether a change shows up in any story, so a pull request with nothing to see gets no comment. */
export const anyDifferent = (results: Results) =>
  results.components.some((c) => c.stories.some((story) => statusOf(story, results.schemes) !== "same"));

/**
 * The schemes worth a row: for a story that looks different, only those that changed. One row stands for several
 * when each side renders the same in all of them.
 */
function rowsOf(story: StoryResult, status: Status, schemes: readonly Scheme[]): Row[] {
  const { before, after } = story;
  const shown = status === "different" ? schemes.filter((s) => imageOf(before?.[s]) !== imageOf(after?.[s])) : schemes;
  const alike = [before, after].every((shots) => {
    if (!shots || shotsOf(shots).every((shot) => "error" in shot)) return true;
    const first = imageOf(shots[shown[0]]);
    return first !== undefined && shown.every((scheme) => imageOf(shots[scheme]) === first);
  });
  if (alike && shown.length > 1) return [{ label: capitalize(shown.join(" and ")), scheme: shown[0] }];
  return shown.map((scheme) => ({ label: capitalize(scheme), scheme }));
}

function cell(shot: Shot | undefined, alt: string, max: number, url: string): string {
  if (!shot) return "—";
  if ("error" in shot) return `Couldn't render: ${text(shot.error)}`;
  return `<img src="${url}/${shot.image}" width="${Math.min(shot.width, max)}" alt="${text(alt)}">`;
}

function table(header: string[], rows: string[][]): string {
  return [header, header.map(() => "---"), ...rows].map((row) => `| ${row.join(" | ")} |`).join("\n");
}

/** A story that looks different, is new or gone, or didn't render: its schemes down, before and after across. */
function compared(component: string, story: StoryResult, status: Status, url: string, schemes: readonly Scheme[]): string {
  const sides = (["before", "after"] as const).filter((side) => story[side]);
  const max = Math.floor(rowWidth / sides.length);
  const rows = rowsOf(story, status, schemes).map((row) => [
    row.label,
    ...sides.map((side) => cell(story[side]![row.scheme], `${component} ${story.name}, ${row.label}, ${side}`, max, url)),
  ]);
  const note = { different: "looks different", new: "new", removed: "removed", failed: "didn't render", same: "" }[status];
  return `**${text(story.name)}** · ${note}\n\n${table(["", ...sides.map(capitalize)], rows)}`;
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
 * The comment for a pull request: only the stories it changes the look of, and of those only the color schemes that
 * changed. Components whose own files changed come first; those that changed only through a shared file, such as the
 * theme, fold into one collapsed section unless nothing changed directly.
 */
export function report(results: Results, url: string, runUrl?: string): string {
  const { schemes } = results;
  const changed = results.components.filter((c) => c.stories.some((story) => statusOf(story, schemes) !== "same"));
  const same = results.components.filter((c) => !changed.includes(c));
  // A results.json without `direct` predates it: treat every component as direct.
  let direct = changed.filter((c) => c.direct !== false);
  let shared = changed.filter((c) => c.direct === false);
  if (!direct.length) [direct, shared] = [shared, []];

  const run = runUrl ? `[the workflow run](${runUrl})` : "the workflow run";
  const intro = [
    marker,
    "## Screenshots",
    changed.length
      ? `The stories this pull request changes the look of. **Before** is ${text(results.base)}; **after** is ${text(results.head)}.`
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
