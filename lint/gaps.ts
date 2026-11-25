#!/usr/bin/env bun
// Every file in the app's stand-in folder (stand-ins for missing @greptile/ui components) must be registered in
// ui-gaps.md by its exact path, such as src/ui-local/toast.tsx. The folder is src/ui-local/, or ui-local/ at the root
// for an app without src/ (a Next.js app with app/ at the root). Run from the app's directory.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const dirs = ["src/ui-local", "ui-local"];
const files = dirs.flatMap((dir) =>
  existsSync(dir)
    ? readdirSync(dir, { recursive: true })
        .map((file) => `${dir}/${String(file).split("\\").join("/")}`)
        .filter((path) => /\.(tsx?|jsx?)$/.test(path))
    : [],
);
const register = existsSync("ui-gaps.md") ? readFileSync("ui-gaps.md", "utf8") : "";

/** The path as a whole word: `src/ui-local/a.ts` doesn't count as a mention of `src/ui-local/a.tsx`, nor `ui-local/a.tsx` of `src/ui-local/a.tsx`. */
const mentions = (path: string) =>
  new RegExp(`(?<![\\w./-])${path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w./-])`).test(register);
const unregistered = files.filter((path) => !mentions(path));

if (unregistered.length) {
  console.error(`Not registered in ui-gaps.md: ${unregistered.join(", ")}.`);
  console.error(
    "Add an entry that names each file by its path: what it is, where it's used, what you ruled out, and the library component it should become.",
  );
  process.exit(1);
}
console.log(`ui gaps: ${files.length} local stand-in(s), all registered`);
