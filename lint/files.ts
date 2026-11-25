import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

export const skipped = new Set(["node_modules", ".git", ".next", "dist", "build", "out", "coverage", ".see", ".turbo", ".vercel", ".output"]);

export const inSkipped = (path: string) => path.split("/").some((part) => skipped.has(part));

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
