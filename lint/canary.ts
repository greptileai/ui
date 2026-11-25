#!/usr/bin/env bun
// Fails when the token rules aren't actually running. The Tailwind plugin disables itself with only a warning
// when it can't resolve Tailwind or find its settings, and oxlint's JS plugin support is still alpha,
// so a passing lint alone proves nothing. Run from the project root, before oxlint.
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Diagnostic = { code: string };

const probe = join("src", "__lint_canary__.tsx");
mkdirSync("src", { recursive: true });
writeFileSync(probe, 'export const Probe = () => <div className="bg-blue-500 p-[3px]" />;\n');

let output = "";
try {
  const oxlint = existsSync("node_modules/.bin/oxlint") ? "node_modules/.bin/oxlint" : "oxlint";
  output = execFileSync("bun", ["--bun", oxlint, "--format", "json", probe], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
} catch (error) {
  output = String((error as { stdout?: string }).stdout ?? "");
} finally {
  rmSync(probe, { force: true });
}

let codes: string[] = [];
try {
  codes = (JSON.parse(output).diagnostics as Diagnostic[]).map((d) => d.code);
} catch {
  console.error(`Lint canary failed: couldn't read oxlint's output.\n${output.slice(0, 500)}`);
  process.exit(1);
}
const expected = ["no-unknown-classes", "no-restricted-classes"];
const missing = expected.filter((rule) => !codes.some((code) => code.includes(rule)));
if (missing.length) {
  console.error(`Lint canary failed: ${missing.join(", ")} didn't fire on a known violation, so the token rules aren't running.`);
  console.error(`Got: ${codes.join(", ") || "no diagnostics"}`);
  process.exit(1);
}
console.log("lint canary: token rules are active");
