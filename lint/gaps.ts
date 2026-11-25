#!/usr/bin/env bun
// Every file in src/ui-local/ (stand-ins for missing @greptile/ui components) must be registered in ui-gaps.md.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const dir = "src/ui-local";
const files = existsSync(dir)
  ? readdirSync(dir, { recursive: true }).map(String).filter((f) => /\.(tsx?|jsx?)$/.test(f))
  : [];
const register = existsSync("ui-gaps.md") ? readFileSync("ui-gaps.md", "utf8") : "";
const stem = (file: string) => file.split("/").pop()!.replace(/\.(tsx?|jsx?)$/, "");
const unregistered = files.filter((file) => !register.includes(stem(file)));

if (unregistered.length) {
  console.error(`Not registered in ui-gaps.md: ${unregistered.map((f) => `${dir}/${f}`).join(", ")}.`);
  console.error("Add an entry naming each file: what it is, where it's used, what you ruled out, and the library component it should become.");
  process.exit(1);
}
console.log(`ui gaps: ${files.length} local stand-in(s), all registered`);
