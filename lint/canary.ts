#!/usr/bin/env bun
// Fails when lint can't be trusted. Run from the project root, before oxlint.
// - The token rules aren't running. The Tailwind plugin disables itself with only a warning when it can't resolve
//   Tailwind or find its settings, and oxlint's JS plugin support is still alpha, so a passing lint alone proves nothing.
// - A source file has a disable comment. oxlint can't be told to ignore them, so a single one can silence any rule.
//   Every source file counts, wherever it lives (src/, app/, the root), except build output, node_modules, and paths
//   git or the oxlint config ignores.
// - In the library only: the app preset misses an escape in lint/fixtures/, or flags the clean code there.
import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

type Diagnostic = { code: string; message: string; help?: string; filename: string; labels?: { span: { line: number } }[] };
type Finding = { file: string; line: number; code: string; text: string };

const failures: string[] = [];
// Absolute, so the fixtures can be linted from their own folder; otherwise found on PATH (a hoisted monorepo install).
const oxlint = existsSync("node_modules/.bin/oxlint") ? resolve("node_modules/.bin/oxlint") : "oxlint";

function lint(args: string[], cwd = "."): Finding[] {
  let output = "";
  try {
    output = execFileSync("bun", ["--bun", oxlint, "--format", "json", ...args], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  } catch (error) {
    output = String((error as { stdout?: string }).stdout ?? "");
  }
  try {
    return (JSON.parse(output).diagnostics as Diagnostic[]).map((d) => ({
      file: d.filename.replace(/^\.\//, ""),
      line: d.labels?.[0]?.span.line ?? 0,
      code: d.code,
      text: `${d.message}${d.help ? ` ${d.help}` : ""}`,
    }));
  } catch {
    console.error(`Lint canary failed: couldn't read oxlint's output.\n${output.slice(0, 500)}`);
    process.exit(1);
  }
}

/** Folders that hold build output or dependencies, never source. */
const skipped = new Set(["node_modules", ".git", ".next", "dist", "build", ".see"]);
const isSource = (path: string) => /\.[cm]?[jt]sx?$/.test(path) && !path.split("/").some((part) => skipped.has(part));

/** Files under `dir`, relative to it: the ones git doesn't ignore, or every file outside a git repository. */
function listFiles(dir: string): string[] {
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

/** The `ignorePatterns` of the oxlint config in `dir`, if it parses (full-line comments are allowed). */
function oxlintIgnores(dir: string): string[] {
  const path = join(dir, ".oxlintrc.json");
  if (!existsSync(path)) return [];
  try {
    const config = JSON.parse(readFileSync(path, "utf8").replace(/^\s*\/\/.*$/gm, ""));
    return ((config.ignorePatterns ?? []) as string[]).filter((pattern) => !pattern.startsWith("!"));
  } catch {
    return [];
  }
}

/** Whether a path matches an ignore pattern: a bare name matches at any depth, a path matches from the root. */
function ignoredBy(patterns: string[]): (path: string) => boolean {
  const globs = patterns.map((pattern) => {
    const trimmed = pattern.replace(/^\.?\//, "").replace(/\/$/, "");
    return { glob: new Bun.Glob(trimmed), anyDepth: !trimmed.includes("/") };
  });
  return (path) => {
    const parts = path.split("/");
    return globs.some(({ glob, anyDepth }) =>
      parts.some((part, i) => glob.match(parts.slice(0, i + 1).join("/")) || (anyDepth && glob.match(part))),
    );
  };
}

// This file names the directives it looks for.
const self = realpathSync(import.meta.path);

/** Source files under `dir`, relative to it, that lint would check. */
function sourceFiles(dir: string): string[] {
  const ignored = ignoredBy(oxlintIgnores(dir));
  return listFiles(dir).filter((path) => isSource(path) && !ignored(path) && realpathSync(join(dir, path)) !== self);
}

// Includes @ts-expect-error: it lets className through to a library component whose props type forbids it.
const directive = /oxlint-disable|eslint-disable|@ts-ignore|@ts-nocheck|@ts-expect-error/i;
/** Comments that switch lint or type checks off. */
function disableComments(dir: string): Finding[] {
  return sourceFiles(dir).flatMap((file) =>
    readFileSync(join(dir, file), "utf8")
      .split("\n")
      .flatMap((text, index) => {
        const match = directive.exec(text);
        return match ? [{ file, line: index + 1, code: "disable-comment", text: match[0] }] : [];
      }),
  );
}

// 1. The token rules run under this project's config. The probe sits at the root, so it leaves no folder behind.
const probe = "__lint_canary__.tsx";
writeFileSync(probe, 'export const Probe = () => <div className="bg-blue-500 p-[3px]" />;\n');
let probeCodes: string[];
try {
  probeCodes = lint([probe]).map((finding) => finding.code);
} finally {
  rmSync(probe, { force: true });
}
const missing = ["no-unknown-classes", "no-restricted-classes"].filter((rule) => !probeCodes.some((code) => code.includes(rule)));
if (missing.length) {
  failures.push(
    `${missing.join(", ")} didn't fire on a known violation, so the token rules aren't running.\n  Got: ${probeCodes.join(", ") || "no diagnostics"}`,
  );
}

// 2. No source file switches checks off.
for (const found of disableComments(".")) {
  failures.push(
    `${found.file}:${found.line} has \`${found.text}\`. Disable comments hide problems from lint and types; fix the code instead. If a rule is wrong for this code, say so rather than silencing it. If the file is generated, add it to ignorePatterns in .oxlintrc.json.`,
  );
}

// 3. In the library: the app preset catches every known escape and accepts the clean code.
const fixtures = join(import.meta.dir, "fixtures");
const inLibrary = existsSync(fixtures) && realpathSync(resolve(import.meta.dir, "..")) === realpathSync(process.cwd());
const expectedLines = new Set<string>();
if (inLibrary) {
  const findings = [
    // Run from the fixtures folder, as an app runs from its root: the Tailwind entry point resolves from the working directory.
    ...lint(["-c", "oxlintrc.json", "."], fixtures),
    ...disableComments(fixtures),
  ];
  const at = (file: string, line: number) => findings.filter((found) => found.file === file && found.line === line);

  for (const file of sourceFiles(fixtures)) {
    readFileSync(join(fixtures, file), "utf8")
      .split("\n")
      .forEach((text, index) => {
        const expect = /\bexpect:\s*([\w\-, ]+)$/.exec(text.trim());
        if (!expect) return;
        expectedLines.add(`${file}:${index + 1}`);
        const got = at(file, index + 1);
        for (const rule of expect[1].split(/[\s,]+/).filter(Boolean)) {
          if (!got.some((found) => found.code.includes(rule))) {
            failures.push(
              `lint/fixtures/${file}:${index + 1} should be flagged by ${rule}, but ${got.length ? `got only ${got.map((f) => f.code).join(", ")}` : "nothing flagged it"}.\n  ${text.trim()}`,
            );
          }
        }
      });
  }
  for (const found of findings) {
    if (!expectedLines.has(`${found.file}:${found.line}`)) {
      failures.push(`lint/fixtures/${found.file}:${found.line} isn't marked as an escape, but ${found.code} flagged it: ${found.text}`);
    }
  }
}

if (failures.length) {
  console.error(`Lint canary failed:\n${failures.map((failure) => `- ${failure}`).join("\n")}`);
  process.exit(1);
}
console.log(
  inLibrary
    ? `lint canary: token rules are active, no source file has a disable comment, and the app preset flagged all ${expectedLines.size} marked escapes in lint/fixtures/ and nothing else`
    : "lint canary: token rules are active and no source file has a disable comment",
);
