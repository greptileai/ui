#!/usr/bin/env bun
// Fails when the app's CSS takes over the theme. Run from the app's directory: `greptile-ui check` runs it, and
// `greptile-ui init` prints the same findings as warnings.
// - A CSS file defines one of the theme's token names (--color-primary, --radius-md), in @theme or anywhere else, or
//   resets a namespace that holds them (--color-*: initial). @greptile/ui/theme.css owns those names: the app's
//   definition restyles the library's components.
// - The app defines tokens of its own: a token variable (--color-brand, --text-display) in its own @theme block, a
//   tailwind.config.* file, or an @config directive. Tokens come from @greptile/ui/theme.css; a missing one is a request
//   to the library, recorded in ui-gaps.md. An @theme block with only other variables is fine.
// Tailwind's compiled output is skipped: it holds the theme's variables because it was built from it.
import { readFileSync, realpathSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { inSkipped, listFiles } from "./files";

export type CssFinding = {
  file: string;
  line: number;
  code: "theme-clash" | "app-token" | "tailwind-config" | "config-directive";
  /** The variable, for theme-clash and app-token. */
  name?: string;
};

const theme = resolve(import.meta.dir, "../src/theme.css");

/** Comments blanked out, keeping every newline so offsets keep their line numbers. */
const withoutComments = (css: string) => css.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));

type Statement = { text: string; line: number; inTheme: boolean };

/** Every declaration and at-rule statement in a stylesheet, with its line and whether it sits in an @theme block. */
function statements(source: string): Statement[] {
  const css = withoutComments(source);
  const lineStarts = [0];
  for (let i = 0; i < css.length; i++) if (css[i] === "\n") lineStarts.push(i + 1);
  const lineAt = (offset: number) => {
    let low = 0;
    let high = lineStarts.length - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (lineStarts[mid] <= offset) low = mid;
      else high = mid - 1;
    }
    return low + 1;
  };
  const found: Statement[] = [];
  const blocks: boolean[] = [];
  let start = 0;
  let depth = 0;
  const end = (at: number) => {
    const raw = css.slice(start, at);
    const text = raw.trim();
    if (text) found.push({ text, line: lineAt(start + raw.indexOf(text)), inTheme: blocks.includes(true) });
    start = at + 1;
  };
  for (let i = 0; i < css.length; i++) {
    const char = css[i];
    if (char === '"' || char === "'") {
      const close = css.indexOf(char, i + 1);
      i = close < 0 ? css.length : close;
    } else if (char === "(") depth++;
    else if (char === ")") depth = Math.max(0, depth - 1);
    else if (depth > 0) continue;
    else if (char === ";") end(i);
    else if (char === "{") {
      blocks.push(/^@theme\b/.test(css.slice(start, i).trim()));
      start = i + 1;
    } else if (char === "}") {
      end(i);
      blocks.pop();
    }
  }
  return found;
}

/** The variables the theme sets, read from src/theme.css. */
function themeNames(): Set<string> {
  return new Set(statements(readFileSync(theme, "utf8")).flatMap((s) => (s.inTheme ? (/^(--[\w-]+)\s*:/.exec(s.text)?.[1] ?? []) : [])));
}

/** Tailwind namespaces that make token classes. A variable in one of these, in an app's own @theme, is a token. */
const tokenNamespace =
  /^--(?:color|spacing|radius|container|breakpoint|text|font|leading|tracking|shadow|inset-shadow|drop-shadow|blur|ease|transition-duration|default)(?:-|$)/;

/** What the app's CSS and config do to the theme, plus which stylesheets import it (for init). */
export function checkCss(dir: string): { findings: CssFinding[]; imports: string[]; retired: string[] } {
  const ours = themeNames();
  const ownTheme = realpathSync(theme);
  /** Our names a declared name covers: itself, or every name a `--color-*: initial` reset clears. */
  const covers = (name: string) => (name.endsWith("*") ? [...ours].some((own) => own.startsWith(name.slice(0, -1))) : ours.has(name));
  const findings: CssFinding[] = [];
  const imports: string[] = [];
  const retired: string[] = [];
  for (const file of listFiles(dir).filter((path) => !inSkipped(path))) {
    if (/^tailwind\.config\.[cm]?[jt]s$/.test(basename(file))) findings.push({ file, line: 1, code: "tailwind-config" });
    if (!file.endsWith(".css") || realpathSync(join(dir, file)) === ownTheme) continue;
    const source = readFileSync(join(dir, file), "utf8");
    // Tailwind's own output (a build in the tree, even one git tracks) holds the compiled theme, not the app's choices.
    if (source.includes("/*! tailwindcss v")) continue;
    if (source.includes("@greptile/ui/theme.css")) imports.push(file);
    if (source.includes("@greptile/ui/tailwind.css")) retired.push(file);
    for (const { text, line, inTheme } of statements(source)) {
      if (/^@config\b/.test(text)) findings.push({ file, line, code: "config-directive" });
      const name = /^(--[\w-]*\*?)\s*:/.exec(text)?.[1];
      if (!name) continue;
      if (covers(name)) findings.push({ file, line, code: "theme-clash", name });
      else if (inTheme && (name === "--*" || tokenNamespace.test(name))) findings.push({ file, line, code: "app-token", name });
    }
  }
  return { findings, imports, retired };
}

const request = "a missing token is a request to the library: record it in ui-gaps.md";

/** One message per file and kind of finding, naming the variables and their lines. */
export function describe(findings: CssFinding[]): string[] {
  const groups = new Map<string, CssFinding[]>();
  for (const f of findings) groups.set(`${f.file}\0${f.code}`, [...(groups.get(`${f.file}\0${f.code}`) ?? []), f]);
  return [...groups.values()].map((group) => {
    const { file, code } = group[0];
    const names = group.map((f) => `${f.name} (line ${f.line})`).join(", ");
    switch (code) {
      case "theme-clash":
        return `${file} defines ${names}. @greptile/ui's theme owns these, and the app's definition restyles the library's components. Remove them; if the app needs a different value, that's a request to the library: record it in ui-gaps.md.`;
      case "app-token":
        return `${file} defines tokens in its own @theme: ${names}. Tokens come from @greptile/ui/theme.css, and lint rejects classes made from any other; ${request}.`;
      case "tailwind-config":
        return `${file} is a Tailwind v3 config. Tailwind v4 reads the theme from CSS, and tokens come from @greptile/ui/theme.css; ${request}. Delete the file.`;
      case "config-directive":
        return `${file} loads a Tailwind v3 config with @config (line ${group.map((f) => f.line).join(", ")}). Tokens come from @greptile/ui/theme.css; ${request}. Remove the directive.`;
    }
  });
}

if (import.meta.main) {
  const { findings } = checkCss(process.cwd());
  if (findings.length) {
    console.error(`ui css: the app's CSS sets tokens, which come only from @greptile/ui's theme:\n${describe(findings).map((m) => `- ${m}`).join("\n")}`);
    process.exit(1);
  }
  console.log("ui css: tokens come only from @greptile/ui's theme");
}
