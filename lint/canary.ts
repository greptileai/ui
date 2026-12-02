#!/usr/bin/env bun
// Fails when lint can't be trusted. Run from the project root, before oxlint.
// - The class rules aren't running. The Tailwind plugin disables itself with only a warning when it can't resolve
//   Tailwind or find its settings, and oxlint's JS plugin support is still alpha, so a passing lint alone proves nothing.
// - An app lints against the library's token-only entry point, so lint rejects Tailwind's own classes.
// - A source file has a disable comment. oxlint can't be told to ignore them, so a single one can silence any rule.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { checkCss } from "./css";
import { inSkipped, listFiles } from "./files";

type Diagnostic = { code: string; message: string; help?: string; filename: string; labels?: { span: { line: number } }[] };
type Finding = { file: string; line: number; code: string; text: string };

const failures: string[] = [];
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

const isSource = (path: string) => /\.[cm]?[jt]sx?$/.test(path) && !inSkipped(path);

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

const self = realpathSync(import.meta.path);

function sourceFiles(dir: string): string[] {
  const ignored = ignoredBy(oxlintIgnores(dir));
  return listFiles(dir).filter((path) => isSource(path) && !ignored(path) && realpathSync(join(dir, path)) !== self);
}

const directive = /oxlint-disable|eslint-disable|@ts-ignore|@ts-nocheck|@ts-expect-error/i;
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

const fixtures = join(import.meta.dir, "fixtures");
const inLibrary = existsSync(fixtures) && realpathSync(resolve(import.meta.dir, "..")) === realpathSync(process.cwd());

// bg-blu-500 is a typo. The library's own lint rejects p-[3px] and the raw fill, and the app preset rejects *:p-0.
// Apps may use text-sm.
const probe = "__lint_canary__.tsx";
writeFileSync(probe, 'export const Probe = () => <div className="bg-blu-500 p-[3px] *:p-0 text-sm"><svg aria-hidden fill="#ff0000" /></div>;\n');
let probeFindings: Finding[];
try {
  probeFindings = lint([probe]);
} finally {
  rmSync(probe, { force: true });
}
const probeCodes = probeFindings.map((finding) => finding.code);
const expected = ["no-unknown-classes", "no-restricted-classes", ...(inLibrary ? ["no-raw-colors"] : [])];
const missing = expected.filter((rule) => !probeCodes.some((code) => code.includes(rule)));
if (missing.length) {
  failures.push(
    `${missing.join(", ")} didn't fire on a known violation, so lint's rules aren't running.\n  Got: ${probeCodes.join(", ") || "no diagnostics"}`,
  );
}
if (!inLibrary && probeFindings.some((finding) => finding.code.includes("no-unknown-classes") && /\btext-sm\b/.test(finding.text))) {
  failures.push(
    "Lint calls text-sm an unknown class, so its Tailwind entry point lacks Tailwind's default theme, like the library's own lint/strict.css. Apps lint against node_modules/@greptile/ui/lint/app.css: set it as settings.better-tailwindcss.entryPoint in .oxlintrc.json, or rerun `bunx greptile-ui init`.",
  );
}

for (const found of disableComments(".")) {
  failures.push(
    `${found.file}:${found.line} has \`${found.text}\`. Disable comments hide problems from lint and types; fix the code instead. If a rule is wrong for this code, say so rather than silencing it. If the file is generated, add it to ignorePatterns in .oxlintrc.json.`,
  );
}

const expectedLines = new Set<string>();
if (inLibrary) {
  const findings = [
    // Run from the fixtures folder, as an app runs from its root: the Tailwind entry point resolves from the working directory.
    ...lint(["-c", "oxlintrc.json", "."], fixtures),
    ...disableComments(fixtures),
    ...checkCss(fixtures).findings.map((found) => ({ ...found, text: found.name ?? found.code })),
  ];
  const at = (file: string, line: number) => findings.filter((found) => found.file === file && found.line === line);

  for (const file of [...sourceFiles(fixtures), ...listFiles(fixtures).filter((path) => path.endsWith(".css"))]) {
    readFileSync(join(fixtures, file), "utf8")
      .split("\n")
      .forEach((text, index) => {
        // `expect: rule, rule(word)`: each rule must flag the line, and with a word, a message of that rule must name it.
        const expect = /\bexpect:\s*([\w\-, ()]+?)\s*(?:\*\/)?$/.exec(text.trim());
        if (!expect) return;
        expectedLines.add(`${file}:${index + 1}`);
        const got = at(file, index + 1);
        for (const spec of expect[1].split(/[\s,]+/).filter(Boolean)) {
          const [, rule = spec, word] = /^([\w-]+)(?:\(([\w-]+)\))?$/.exec(spec) ?? [];
          if (!got.some((found) => found.code.includes(rule) && (!word || found.text.includes(word)))) {
            const flagged = got.length ? `got only ${got.map((f) => (word ? `${f.code}: ${f.text}` : f.code)).join(", ")}` : "nothing flagged it";
            failures.push(`lint/fixtures/${file}:${index + 1} should be flagged by ${rule}${word ? ` naming ${word}` : ""}, but ${flagged}.\n  ${text.trim()}`);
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
    ? `lint canary: class rules are active, no source file has a disable comment, and the app preset and the CSS check flagged all ${expectedLines.size} marked escapes in lint/fixtures/ and nothing else`
    : "lint canary: class rules are active, Tailwind's own classes pass, and no source file has a disable comment",
);
