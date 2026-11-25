// The app's own files, for the checks that read them: the lint canary and the CSS check.
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

/** Folders that hold build output or dependencies, never source. */
export const skipped = new Set(["node_modules", ".git", ".next", "dist", "build", "out", "coverage", ".see", ".turbo", ".vercel", ".output"]);

/** Whether a path lies in one of the skipped folders. */
export const inSkipped = (path: string) => path.split("/").some((part) => skipped.has(part));

/** Files under `dir`, relative to it: the ones git doesn't ignore, or every file outside a git repository. */
export function listFiles(dir: string): string[] {
  const git = spawnSync("git", ["ls-files", "--cached", "--others", "--exclude-standard", "-z"], { cwd: dir, encoding: "utf8" });
  if (git.status === 0) return git.stdout.split("\0").filter((path) => path && existsSync(join(dir, path)));
  const walk = (sub: string): string[] =>
    readdirSync(join(dir, sub), { withFileTypes: true }).flatMap((entry) => {
      const path = sub ? `${sub}/${entry.name}` : entry.name;
      if (entry.isDirectory()) return skipped.has(entry.name) ? [] : walk(path);
      return entry.isFile() ? [path] : [];
    });
  return walk("");
}
