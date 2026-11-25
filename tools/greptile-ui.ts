#!/usr/bin/env bun
// The `greptile-ui` command, run from an app's directory (in a monorepo, the app's package).
//
//   greptile-ui init [--greptile] [--dry-run]   set the app up: agent docs, lint, gap register, scripts, skill
//   greptile-ui check                           lint canary, oxlint, gap register (the app's `ui:check`)
//   greptile-ui see [options]                   screenshot and check the app (see tools/see.ts)
//
// The tooling these need is optional for apps that only use the components; init installs it.
import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, mkdirSync, readdirSync, readFileSync, readlinkSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";

const library = resolve(import.meta.dir, "..");
const [command, ...rest] = process.argv.slice(2);

/** The optional peer dependencies each command needs. */
const tooling = {
  check: ["oxlint", "eslint-plugin-better-tailwindcss"],
  see: ["playwright", "@axe-core/playwright"],
};

function run(args: string[]): number {
  return spawnSync(args[0], args.slice(1), { stdio: "inherit" }).status ?? 1;
}

/** Packages not installed in the app's node_modules or any above it (a monorepo root). */
function missing(names: string[], from = process.cwd()): string[] {
  return names.filter((name) => {
    for (let dir = from; ; dir = dirname(dir)) {
      if (existsSync(join(dir, "node_modules", name, "package.json"))) return false;
      if (dirname(dir) === dir) return true;
    }
  });
}

if (command === "see" || command === "check") {
  const absent = missing(tooling[command]);
  if (absent.length) {
    console.error(`greptile-ui ${command} needs ${absent.join(" and ")}. Run \`bunx greptile-ui init\` to install them.`);
    process.exit(1);
  }
}
if (command === "see") process.exit(run(["bun", join(library, "tools/see.ts"), ...rest]));
if (command === "check") {
  for (const step of [
    ["bun", join(library, "lint/canary.ts")],
    ["bun", "--bun", "oxlint"],
    ["bun", join(library, "lint/gaps.ts")],
  ]) {
    const status = run(step);
    if (status !== 0) process.exit(status);
  }
  process.exit(0);
}
if (command !== "init") {
  console.error("Usage: greptile-ui init [--greptile] [--dry-run] | check | see [--url <url>] [--click <text>] [--mobile] [--strict]");
  process.exit(command ? 1 : 0);
}

// ---------- init ----------
const app = process.cwd();
const dryRun = rest.includes("--dry-run");
const report: string[] = [];
const note = (status: string, path: string, detail = "") => report.push(`  ${status.padEnd(13)}${path}${detail ? ` ${detail}` : ""}`);

if (!existsSync(join(app, "package.json"))) {
  console.error("Run this from the app's directory, the one with its package.json (in a monorepo, the app's package).");
  process.exit(1);
}

/** The library as the app sees it: its node_modules copy, or a hoisted one above it in a monorepo. */
function libraryFromApp(): string {
  for (let dir = app; ; dir = dirname(dir)) {
    const installed = join(dir, "node_modules/@greptile/ui");
    if (existsSync(installed)) return relative(app, installed);
    if (dirname(dir) === dir) return relative(app, library);
  }
}
const lib = libraryFromApp();
const kit = (file: string) => readFileSync(join(library, "app-kit", file), "utf8");

function write(path: string, content: string, status: string, detail?: string) {
  const full = join(app, path);
  const current = existsSync(full) ? readFileSync(full, "utf8") : undefined;
  if (current === content) return note("unchanged", path);
  if (!dryRun) {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
  }
  note(dryRun ? `would ${status.replace(/d$/, "")}` : status, path, detail);
}

const read = (path: string) => (existsSync(join(app, path)) ? readFileSync(join(app, path), "utf8") : undefined);

/** Parses a JSON file, or returns undefined when it has comments or anything else plain JSON can't hold. */
function parseJson(text: string): Record<string, unknown> | undefined {
  try {
    const value = JSON.parse(text);
    return value && typeof value === "object" && !Array.isArray(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

const indentOf = (text: string) => text.match(/^[ \t]+(?=")/m)?.[0] ?? "  ";

// AGENTS.md: one marked block, replaced in place on later runs.
function agentsMd() {
  const begin = "<!-- @greptile/ui -->";
  const end = "<!-- /@greptile/ui -->";
  const block = `${begin}\n${kit("AGENTS.md").trim()}\n${end}`;
  const current = read("AGENTS.md");
  if (current === undefined) return write("AGENTS.md", `${block}\n`, "created");
  const from = current.indexOf(begin);
  const to = current.indexOf(end);
  if (from >= 0 && to > from) {
    return write("AGENTS.md", current.slice(0, from) + block + current.slice(to + end.length), "updated", "(the @greptile/ui block)");
  }
  write("AGENTS.md", `${current.trimEnd()}\n\n${block}\n`, "updated", "(added the @greptile/ui block)");
}

// CLAUDE.md: Claude Code reads AGENTS.md only through an import.
function claudeMd() {
  const current = read("CLAUDE.md");
  if (current === undefined) return write("CLAUDE.md", "@AGENTS.md\n", "created");
  if (/^@AGENTS\.md\s*$/m.test(current)) return note("unchanged", "CLAUDE.md");
  write("CLAUDE.md", `@AGENTS.md\n\n${current}`, "updated", "(imports AGENTS.md)");
}

// .oxlintrc.json: the app preset plus the settings oxlint doesn't inherit through `extends`.
function oxlintrc() {
  const dotted = lib.startsWith("..") ? lib : `./${lib}`;
  const preset = `${dotted}/lint/app.json`;
  const template = kit("oxlintrc.json").replace(/(\.\/)?node_modules\/@greptile\/ui\//g, (_, dot) => `${dot ? dotted : lib}/`);
  const withoutComments = (text: string) => text.replace(/^\s*\/\/.*$/gm, "");
  const parsed = parseJson(withoutComments(template))!;
  const ours = (parsed.settings as Record<string, unknown>)["better-tailwindcss"] as { entryPoint: string; selectors: { extends: unknown[] } };
  const ourIgnores = (parsed.ignorePatterns as string[] | undefined) ?? [];
  const current = read(".oxlintrc.json");
  if (current === undefined) return write(".oxlintrc.json", template, "created");

  /** The config with the preset, our ignore patterns and our settings merged in; the app's own entries stay. */
  function merge(original: Record<string, unknown>): Record<string, unknown> {
    const config = structuredClone(original);
    const presets = ((config.extends as string[] | undefined) ?? []).filter((entry) => entry === preset || !entry.endsWith("@greptile/ui/lint/app.json"));
    config.extends = presets.includes(preset) ? presets : [...presets, preset];
    const ignores = (config.ignorePatterns as string[] | undefined) ?? [];
    config.ignorePatterns = [...ignores, ...ourIgnores.filter((pattern) => !ignores.includes(pattern))];
    const existing = ((config.settings ?? {}) as Record<string, Record<string, unknown>>)["better-tailwindcss"] ?? {};
    const selectors = (existing.selectors as { extends?: unknown[] } | undefined)?.extends ?? [];
    const missing = ours.selectors.extends.filter((own) => !selectors.some((selector) => JSON.stringify(selector) === JSON.stringify(own)));
    config.settings = {
      ...(config.settings as object),
      "better-tailwindcss": { ...existing, entryPoint: ours.entryPoint, selectors: { ...(existing.selectors as object), extends: [...selectors, ...missing] } },
    };
    return config;
  }
  const complete = (config: Record<string, unknown>) => JSON.stringify(merge(config)) === JSON.stringify(config);

  const plain = parseJson(current);
  if (plain) {
    if (complete(plain)) return note("unchanged", ".oxlintrc.json");
    return write(".oxlintrc.json", `${JSON.stringify(merge(plain), null, indentOf(current))}\n`, "updated", "(merged the preset and its settings)");
  }
  // A file with comments, such as the one init creates, is never rewritten as a whole. Its Tailwind entry point is
  // replaced in place, so an app set up before the entry point moved picks up the new one.
  const replaced = current.replace(/("entryPoint"\s*:\s*)"[^"]*"/, (_, key: string) => `${key}${JSON.stringify(ours.entryPoint)}`);
  const config = parseJson(withoutComments(replaced));
  if (config && complete(config)) {
    if (replaced === current) return note("unchanged", ".oxlintrc.json");
    return write(".oxlintrc.json", replaced, "updated", `(the Tailwind entry point is now ${ours.entryPoint})`);
  }
  note("skipped", ".oxlintrc.json", "(it has comments or isn't JSON, so it wasn't rewritten). Add these by hand:");
  report.push(`    "extends": [..., "${preset}"]`);
  report.push(`    "ignorePatterns": [..., ${ourIgnores.map((pattern) => JSON.stringify(pattern)).join(", ")}]`);
  report.push(`    "settings": { "better-tailwindcss": ${JSON.stringify(ours)} }`);
}

/** The port the app's dev server listens on: one its `dev` script sets, Next.js's 3000, or the common 5173. */
function devPort(pkg: Record<string, unknown>): number {
  const dev = ((pkg.scripts ?? {}) as Record<string, string>).dev ?? "";
  const set = dev.match(/(?:--port[= ]|-p |PORT=)(\d+)/)?.[1];
  if (set) return Number(set);
  return "next" in { ...(pkg.dependencies as object), ...(pkg.devDependencies as object) } ? 3000 : 5173;
}

// package.json scripts: added next to the app's own, never replacing them.
function scripts() {
  const text = read("package.json")!;
  const pkg = parseJson(text);
  if (!pkg) return note("skipped", "package.json", "(couldn't parse it)");
  const wanted = { "ui:check": "greptile-ui check", "ui:see": `greptile-ui see --url http://localhost:${devPort(pkg)}` };
  const current = (pkg.scripts ?? {}) as Record<string, string>;
  const added = Object.keys(wanted).filter((name) => !(name in current));
  for (const name of Object.keys(wanted) as (keyof typeof wanted)[]) {
    if (name in current && current[name] !== wanted[name]) note("kept", `package.json`, `scripts["${name}"] as the app has it (init would add "${wanted[name]}")`);
  }
  if (!added.length) return note("unchanged", "package.json", "(scripts)");
  pkg.scripts = { ...current, ...Object.fromEntries(added.map((name) => [name, wanted[name as keyof typeof wanted]])) };
  write("package.json", `${JSON.stringify(pkg, null, indentOf(text))}\n`, "updated", `(added scripts ${added.join(", ")})`);
}

function uiGaps() {
  if (read("ui-gaps.md") === undefined) write("ui-gaps.md", kit("ui-gaps.md"), "created");
  else note("unchanged", "ui-gaps.md");
}

// The skill, linked so it tracks the installed version: Claude Code reads .claude/skills, other agents .agents/skills.
function skillLink(dir: string) {
  const path = `${dir}/use-greptile-ui`;
  const full = join(app, path);
  const target = relative(join(app, dir), join(app, lib, "skills/use-greptile-ui"));
  const stat = existsSync(full) || isLink(full) ? lstatSync(full) : undefined;
  if (stat?.isSymbolicLink() && readlinkSync(full) === target) return note("unchanged", path);
  if (stat && !stat.isSymbolicLink()) return note("skipped", path, "(a real folder is there; remove it to link the installed skill)");
  if (!dryRun) {
    mkdirSync(join(app, dir), { recursive: true });
    if (stat) rmSync(full);
    symlinkSync(target, full);
  }
  note(dryRun ? "would link" : "linked", path, `-> ${target}`);
}

function isLink(path: string): boolean {
  try {
    return lstatSync(path).isSymbolicLink();
  } catch {
    return false;
  }
}

// .greptile/config.json: the app review rules, merged by rule id.
function greptile() {
  const ours = parseJson(kit("greptile/config.json"))!;
  const current = read(".greptile/config.json");
  if (current === undefined) return write(".greptile/config.json", kit("greptile/config.json"), "created");
  const config = parseJson(current);
  if (!config) {
    return note("skipped", ".greptile/config.json", `(couldn't parse it). Merge ${join(lib, "app-kit/greptile/config.json")} by hand.`);
  }
  const before = JSON.stringify(config);
  const context = (config.context ?? {}) as { repos?: string[] };
  const repos = (ours.context as { repos: string[] }).repos;
  config.context = { ...context, repos: [...new Set([...(context.repos ?? []), ...repos])] };
  const instructions = String(config.instructions ?? "");
  if (!instructions.includes(ours.instructions as string)) config.instructions = [instructions, ours.instructions].filter(Boolean).join("\n\n");
  const ourRules = ours.rules as { id: string }[];
  const rules = ((config.rules ?? []) as { id?: string }[]).map((rule) => ourRules.find((own) => own.id === rule.id) ?? rule);
  config.rules = [...rules, ...ourRules.filter((own) => !rules.some((rule) => rule.id === own.id))];
  if (JSON.stringify(config) === before) return note("unchanged", ".greptile/config.json");
  write(".greptile/config.json", `${JSON.stringify(config, null, indentOf(current))}\n`, "updated", "(merged the @greptile/ui review rules)");
}

// The tooling behind ui:check and ui:see, as devDependencies, with the app's package manager.
function installTooling() {
  const absent = missing([...tooling.check, ...tooling.see], app);
  if (!absent.length) return note("unchanged", "devDependencies", "(the tooling is installed)");
  const versions = (parseJson(readFileSync(join(library, "package.json"), "utf8"))!.devDependencies ?? {}) as Record<string, string>;
  const specs = absent.map((name) => (versions[name] ? `${name}@${versions[name]}` : name));
  let bun = false;
  for (let dir = app; ; dir = dirname(dir)) {
    if (existsSync(join(dir, "bun.lock")) || existsSync(join(dir, "bun.lockb"))) bun = true;
    if (bun || existsSync(join(dir, "package-lock.json")) || dirname(dir) === dir) break;
  }
  const install = bun ? ["bun", "add", "--dev", ...specs] : ["npm", "install", "--save-dev", ...specs];
  if (dryRun) return note("would run", install.join(" "));
  const result = spawnSync(install[0], install.slice(1), { cwd: app, encoding: "utf8" });
  if (result.status !== 0) {
    note("failed", install.join(" "), "(run it yourself)");
    report.push(`    ${(result.stderr || result.stdout || "").trim().split("\n").slice(-3).join("\n    ")}`);
    return;
  }
  note("installed", specs.join(" "), `(${install.slice(0, 2).join(" ")})`);
}

/** Stylesheets that import the library's CSS (`theme.css`), or the retired `tailwind.css`; init can't know which file is the app's main one. */
function cssImports(): { current: string[]; retired: string[] } {
  const found = { current: [] as string[], retired: [] as string[] };
  const scan = (dir: string, depth: number) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.name === "node_modules" || entry.name.startsWith(".")) continue;
      const path = join(dir, entry.name);
      if (entry.isDirectory()) {
        if (depth > 0) scan(path, depth - 1);
      } else if (entry.name.endsWith(".css")) {
        const css = readFileSync(path, "utf8");
        if (css.includes("@greptile/ui/theme.css")) found.current.push(relative(app, path));
        if (css.includes("@greptile/ui/tailwind.css")) found.retired.push(relative(app, path));
      }
    }
  };
  scan(app, 4);
  return found;
}

agentsMd();
claudeMd();
oxlintrc();
uiGaps();
scripts();
skillLink(".claude/skills");
skillLink(".agents/skills");
if (rest.includes("--greptile")) greptile();
installTooling();

console.log(`@greptile/ui init${dryRun ? " (dry run: nothing written)" : ""}, library at ${lib}`);
console.log(report.join("\n"));
const next = ["npx playwright install chromium   (once per machine, for ui:see)"];
const css = cssImports();
for (const file of css.retired) {
  next.unshift(`In ${file}, replace @import "@greptile/ui/tailwind.css"; with @import "tailwindcss"; then @import "@greptile/ui/theme.css"; (the old file is gone)`);
}
if (!css.current.length && !css.retired.length) next.unshift('Add @import "@greptile/ui/theme.css"; after @import "tailwindcss"; in the app\'s main stylesheet');
// The preset's lint plugin is TypeScript, which Node won't load from node_modules: oxlint has to run under Bun.
const appScripts = (parseJson(read("package.json") ?? "")?.scripts ?? {}) as Record<string, string>;
for (const [name, script] of Object.entries(appScripts)) {
  if (/(?:^|[\s;&|(])(?:npx\s+)?oxlint\b/.test(script) && !/bunx? --bun oxlint/.test(script)) {
    next.push(`scripts["${name}"] runs oxlint under Node, which can't load the preset's TypeScript plugin. Run it as \`bun --bun oxlint\`.`);
  }
}
console.log(`\nNext:\n${next.map((step) => `  - ${step}`).join("\n")}`);
