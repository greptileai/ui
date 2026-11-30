#!/usr/bin/env bun
// bun scripts/screenshots/publish.ts <out> <pull request number>
//
// In CI, after compare.ts: commits the images report.ts's comment shows, on their own, to
// refs/ui-screenshots/pr-<number>, a ref outside refs/heads so clones and fetches never download it, then posts the
// comment on the pull request, or updates the one it posted before. When no story looks different, it only updates an
// earlier comment. Comments link images by commit, so a comment keeps its images until a later run replaces it. Needs GH_TOKEN, GITHUB_REPOSITORY and a
// checkout that can push.
import { $ } from "bun";
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { Results } from "./compare";
import { anyDifferent, marker, report } from "./report";

const [out, pr] = process.argv.slice(2);
const repo = process.env.GITHUB_REPOSITORY;
if (!out || !pr || !repo) {
  console.error("Usage: GITHUB_REPOSITORY=<owner>/<repo> bun scripts/screenshots/publish.ts <out> <pull request number>");
  process.exit(1);
}
const server = process.env.GITHUB_SERVER_URL ?? "https://github.com";
const runUrl = process.env.GITHUB_RUN_ID ? `${server}/${repo}/actions/runs/${process.env.GITHUB_RUN_ID}` : undefined;
const results: Results = JSON.parse(readFileSync(join(out, "results.json"), "utf8"));

const mine = `.[] | select(.user.login == "github-actions[bot]" and (.body | startswith(${JSON.stringify(marker)}))) | .id`;
const [existing] = (await $`gh api --paginate repos/${repo}/issues/${pr}/comments --jq ${mine}`.text()).split("\n").filter(Boolean);
if (!anyDifferent(results) && !existing) {
  console.log("publish: no story looks different and there's no earlier comment, so nothing to post");
  process.exit(0);
}

// The comment links images by a commit made below, so draft it with a placeholder to learn which images it shows.
const draft = report(results, "IMAGES");
const images = readdirSync(join(out, "images"))
  .filter((image) => draft.includes(`IMAGES/${image}"`))
  .sort();
let imageUrl = "";
if (images.length) {
  const bot = "github-actions[bot]";
  const email = "41898282+github-actions[bot]@users.noreply.github.com";
  const identity = { GIT_AUTHOR_NAME: bot, GIT_AUTHOR_EMAIL: email, GIT_COMMITTER_NAME: bot, GIT_COMMITTER_EMAIL: email };
  const blobs = (await $`git hash-object -w ${images.map((image) => join(out, "images", image))}`.text()).trim().split("\n");
  const listing = images.map((image, i) => `100644 blob ${blobs[i]}\t${image}\n`).join("");
  const tree = (await $`git mktree < ${Buffer.from(listing)}`.text()).trim();
  const commit = (await $`git commit-tree ${tree} -m ${`Screenshots for #${pr}`}`.env({ ...process.env, ...identity }).text()).trim();
  await $`git push --force --quiet origin ${commit}:refs/ui-screenshots/pr-${pr}`;
  imageUrl = `${server}/${repo}/raw/${commit}`;
}

const body = join(out, "comment.json");
writeFileSync(body, JSON.stringify({ body: report(results, imageUrl, runUrl) }));
if (existing) await $`gh api --method PATCH repos/${repo}/issues/comments/${existing} --input ${body}`.quiet();
else await $`gh api repos/${repo}/issues/${pr}/comments --input ${body}`.quiet();
console.log(`publish: ${existing ? "updated" : "posted"} the screenshots comment on #${pr}`);
