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
type Row = { label: string; schemes: Scheme[] };

const imageOf = (shot?: Shot) => (shot && "image" in shot ? shot.image : undefined);
const shotsOf = (shots?: Shots) => Object.values(shots ?? {});
const capitalize = (text: string) => text[0].toUpperCase() + text.slice(1);
/**
 * Text from a checkout (story, component and branch names, errors) made safe anywhere in the comment: one line, and
 * everything but letters, digits, spaces and hyphens as a character reference, so it can't become markdown, HTML, a
 * link or a table cell's end. GitHub finds mentions after decoding references, so a zero-width space follows each @.
 */
const text = (value: string) =>
  value.replace(/\s+/g, " ").replace(/[^A-Za-z0-9 -]/gu, (c) => (c === "@" ? "&#64;&#8203;" : `&#${c.codePointAt(0)};`));

function statusOf({ before, after }: StoryResult, schemes: readonly Scheme[]): Status {
  if ([...shotsOf(before), ...shotsOf(after)].some((shot) => "error" in shot)) return "failed";
  if (!before) return "new";
  if (!after) return "removed";
  return schemes.some((scheme) => imageOf(before[scheme]) !== imageOf(after[scheme])) ? "different" : "same";
}

/** One row per scheme, or one for all of them when every side renders the same in each. */
function rowsOf({ before, after }: StoryResult, schemes: readonly Scheme[]): Row[] {
  const alike = [before, after].every((shots) => {
    if (!shots || shotsOf(shots).every((shot) => "error" in shot)) return true;
    const first = imageOf(shots[schemes[0]]);
    return first !== undefined && schemes.every((scheme) => imageOf(shots[scheme]) === first);
  });
  if (alike && schemes.length > 1) return [{ label: capitalize(schemes.join(" and ")), schemes: [schemes[0]] }];
  return schemes.map((scheme) => ({ label: capitalize(scheme), schemes: [scheme] }));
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
function compared(component: string, story: StoryResult, status: Status, schemes: readonly Scheme[], url: string): string {
  const sides = (["before", "after"] as const).filter((side) => story[side]);
  const max = Math.floor(rowWidth / sides.length);
  const rows = rowsOf(story, schemes).map((row) => [
    row.label,
    ...sides.map((side) => cell(story[side]![row.schemes[0]], `${component} ${story.name}, ${row.label}, ${side}`, max, url)),
  ]);
  const note = { different: "looks different", new: "new", removed: "removed", failed: "didn't render", same: "" }[status];
  return `**${text(story.name)}** · ${note}\n\n${table(["", ...sides.map(capitalize)], rows)}`;
}

/** A story that looks the same before and after: one image per scheme, side by side. */
function unchanged(component: string, story: StoryResult, schemes: readonly Scheme[], url: string): string {
  const rows = rowsOf(story, schemes);
  const max = Math.floor(rowWidth / rows.length);
  const images = rows.map((row) => cell(story.after![row.schemes[0]], `${component} ${story.name}, ${row.label}`, max, url));
  return `**${text(story.name)}**\n\n${table(rows.map((row) => row.label), [images])}`;
}

function summaryOf(stories: { status: Status }[]): string {
  if (!stories.length) return "no story rendered";
  const count = (status: Status) => stories.filter((s) => s.status === status).length;
  if (stories.length && count("new") === stories.length) return "new";
  if (stories.length && count("removed") === stories.length) return "removed";
  const parts = [
    count("different") &&
      `${count("different")} of ${stories.length} ${stories.length === 1 ? "story" : "stories"} ${count("different") === 1 ? "looks" : "look"} different`,
    count("new") && `${count("new")} new`,
    count("removed") && `${count("removed")} removed`,
    count("failed") && `${count("failed")} didn't render`,
  ].filter(Boolean);
  return parts.length ? parts.join(", ") : "looks the same";
}

function section(component: ComponentResult, schemes: readonly Scheme[], url: string, compact: boolean): string {
  const name = componentName(component.name);
  const stories = component.stories.map((story) => ({ story, status: statusOf(story, schemes) }));
  const shown = stories.filter((s) => s.status !== "same");
  const same = stories.filter((s) => s.status === "same");
  const parts = [`### ${text(name)}`, `${capitalize(summaryOf(stories))}.`, ...shown.map((s) => compared(name, s.story, s.status, schemes, url))];
  if (same.length) {
    const summary = `${same.length} ${same.length === 1 ? "story looks" : "stories look"} the same: ${same.map((s) => text(s.story.name)).join(", ")}`;
    parts.push(
      compact
        ? `${summary}.`
        : `<details>\n<summary>${summary}</summary>\n\n${same.map((s) => unchanged(name, s.story, schemes, url)).join("\n\n")}\n\n</details>`,
    );
  }
  return parts.join("\n\n");
}

/** The comment for a pull request: a section per affected component, cut to fit GitHub's limit if it must be. */
export function report(results: Results, url: string, runUrl?: string): string {
  const { schemes } = results;
  const same = (c: ComponentResult) => c.stories.every((story) => statusOf(story, schemes) === "same");
  // Components that look different first; the sort keeps the layer and name order within each group.
  const components = [...results.components].sort((a, b) => Number(same(a)) - Number(same(b)));
  const intro = [
    marker,
    "## Screenshots",
    results.components.length
      ? `Every story of the components this pull request changes, in ${schemes.join(" and ")}. **Before** is ${text(results.base)}; **after** is ${text(results.head)}.`
      : "This pull request doesn't change any component.",
    ...(["before", "after"] as const).flatMap((side) =>
      results.errors[side] ? [`> [!WARNING]\n> Couldn't render the stories ${side} this change: ${text(results.errors[side])}`] : [],
    ),
    components.map((c) => `- **${text(componentName(c.name))}**: ${summaryOf(c.stories.map((s) => ({ status: statusOf(s, schemes) })))}`).join("\n"),
  ];
  const run = runUrl ? `[the workflow run](${runUrl})` : "the workflow run";
  const outro = `<sub>Rendered by ${run}. To see one story locally: \`bun run see --story <component>/<Story> --dark\`.</sub>`;

  for (const compact of [false, true]) {
    const sections = components.map((c) => section(c, schemes, url, compact));
    const body = [...intro, ...sections, outro].filter(Boolean).join("\n\n");
    if (body.length <= limit) return body;
  }
  // Even with unchanged stories listed by name, it's too long: keep the components that fit.
  const kept: string[] = [];
  let length = [...intro, outro].join("\n\n").length + 200;
  for (const c of components) {
    const text = section(c, schemes, url, true);
    if (length + text.length + 2 > limit) break;
    kept.push(text);
    length += text.length + 2;
  }
  const rest = components.length - kept.length;
  const cut = `${rest} more ${rest === 1 ? "component" : "components"} didn't fit in a comment: their images are in ${run}'s artifact.`;
  return [...intro, ...kept, cut, outro].filter(Boolean).join("\n\n");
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
