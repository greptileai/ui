// Generates every derived file from its source. `--check` fails if any is stale instead of writing.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import type { Contract } from "../src/contract";

const root = join(import.meta.dir, "..");
const check = process.argv.includes("--check");
/** Optional per-build settings: whether Tailwind defaults are reset, and which docs exist. */
const config = { resetTailwind: true, contracts: true, api: true, ...(existsSync(join(root, "generate.config.json")) ? JSON.parse(readFileSync(join(root, "generate.config.json"), "utf8")) : {}) };

// ---------- tokens ----------
type Node = { $value?: unknown; $type?: string; $description?: string; [key: string]: unknown };
type Token = { path: string; group: string; name: string; type: string; value: unknown; description?: string };

const tokens = new Map<string, Token>();
for (const file of readdirSync(join(root, "tokens")).filter((f) => f.endsWith(".tokens.json")).sort()) {
  walk(JSON.parse(readFileSync(join(root, "tokens", file), "utf8")), [], undefined);
}

function walk(node: Node, path: string[], inherited: string | undefined) {
  const type = node.$type ?? inherited;
  if ("$value" in node) {
    if (!type) throw new Error(`Token ${path.join(".")} has no $type`);
    const [group, ...rest] = path;
    tokens.set(path.join("."), { path: path.join("."), group, name: rest.join("-"), type, value: node.$value, description: node.$description });
    return;
  }
  for (const [key, child] of Object.entries(node)) if (!key.startsWith("$")) walk(child as Node, [...path, key], type);
}

function resolve(value: unknown, seen: string[] = []): any {
  if (typeof value !== "string" || !/^\{[^}]+\}$/.test(value)) return value;
  const ref = value.slice(1, -1);
  const target = tokens.get(ref);
  if (!target) throw new Error(`Unknown token reference ${value}`);
  if (seen.includes(ref)) throw new Error(`Circular token reference ${[...seen, ref].join(" -> ")}`);
  return resolve(target.value, [...seen, ref]);
}

const dim = (v: { value: number; unit: string }) => `${v.value}${v.unit}`;

function cssValue(t: Token): string {
  const v = resolve(t.value);
  switch (t.type) {
    case "color":
      return v;
    case "dimension":
    case "duration":
      return dim(v);
    case "fontFamily":
      return (v as string[]).map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ");
    case "fontWeight":
      return String(v);
    case "cubicBezier":
      return `cubic-bezier(${v.join(", ")})`;
    case "shadow":
      return `${dim(v.offsetX)} ${dim(v.offsetY)} ${dim(v.blur)} ${dim(v.spread)} ${v.color}`;
    default:
      throw new Error(`No CSS output for $type "${t.type}" (${t.path})`);
  }
}

/** Token group -> Tailwind theme namespace and the utilities it powers. */
const groups: Record<string, { namespace: string; title: string; utilities: string }> = {
  color: { namespace: "color", title: "Color", utilities: "`bg-*`, `text-*`, `border-*`, `ring-*`" },
  space: { namespace: "spacing", title: "Spacing", utilities: "`p-*`, `m-*`, `gap-*`, `inset-*`, `h-*`, `w-*`, `size-*`" },
  radius: { namespace: "radius", title: "Radius", utilities: "`rounded-*`" },
  container: { namespace: "container", title: "Width", utilities: "`max-w-*`, `w-*`" },
  breakpoint: { namespace: "breakpoint", title: "Breakpoints", utilities: "`sm:`, `md:`, `lg:`" },
  font: { namespace: "font", title: "Font family", utilities: "`font-*`" },
  text: { namespace: "text", title: "Text size", utilities: "`text-*` (sets line height too)" },
  weight: { namespace: "font-weight", title: "Font weight", utilities: "`font-*`" },
  shadow: { namespace: "shadow", title: "Shadow", utilities: "`shadow-*`" },
  motion: { namespace: "", title: "Motion", utilities: "`transition`, `transition-colors`, `transition-opacity` use these defaults" },
};

function themeCss(): string {
  const lines: string[] = config.resetTailwind ? ["--*: initial;"] : [];
  for (const t of tokens.values()) {
    if (t.group === "base") continue;
    const g = groups[t.group];
    if (!g) throw new Error(`Token group "${t.group}" has no Tailwind namespace (${t.path})`);
    if (t.group === "text") {
      const v = resolve(t.value);
      lines.push(`--text-${t.name}: ${dim(v.fontSize)};`, `--text-${t.name}--line-height: ${v.lineHeight};`);
    } else if (t.group === "motion") {
      const prop = t.name === "duration" ? "--default-transition-duration" : "--default-transition-timing-function";
      lines.push(`${prop}: ${cssValue(t)};`);
    } else {
      lines.push(`--${g.namespace}-${t.name}: ${cssValue(t)};`);
    }
  }
  lines.push("--default-font-family: var(--font-sans);", "--default-mono-font-family: var(--font-mono);");
  return [
    "/* Generated from tokens/ by scripts/generate.ts. Edit the tokens, then run `bun run generate`. */",
    "@theme {",
    ...lines.map((l) => `  ${l}`),
    "}",
    "",
  ].join("\n");
}

function tokenTables(): string {
  const out: string[] = [];
  for (const [group, g] of Object.entries(groups)) {
    const rows = [...tokens.values()].filter((t) => t.group === group);
    if (rows.length === 0) continue;
    out.push(`### ${g.title}: ${g.utilities}`, "", "| Token | Value | Use |", "| --- | --- | --- |");
    for (const t of rows) {
      const value = t.group === "text" ? `${dim(resolve(t.value).fontSize)} / ${resolve(t.value).lineHeight}` : cssValue(t);
      out.push(`| \`${t.name}\` | \`${value}\` | ${t.description ?? ""} |`);
    }
    out.push("");
  }
  return out.join("\n").trimEnd();
}

function replaceBlock(text: string, name: string, body: string): string {
  const start = `<!-- generated:${name} -->`;
  const end = `<!-- /generated:${name} -->`;
  const from = text.indexOf(start);
  const to = text.indexOf(end);
  if (from < 0 || to < 0) throw new Error(`Missing ${start} ... ${end} markers`);
  return `${text.slice(0, from + start.length)}\n${body}\n${text.slice(to)}`;
}

// ---------- contracts ----------
const componentsDir = join(root, "src/components");
const contracts: Contract[] = [];
for (const dir of config.contracts ? readdirSync(componentsDir).sort() : []) {
  const file = join(componentsDir, dir, `${dir}.contract.ts`);
  if (existsSync(file)) contracts.push((await import(file)).default);
}
contracts.sort((a, b) => a.name.localeCompare(b.name));
const anchor = (name: string) => `#${name.toLowerCase()}`;

function componentsMd(): string {
  const out = [
    "<!-- Generated from src/components/*/*.contract.ts by scripts/generate.ts. Do not edit. -->",
    "# @greptile/ui components",
    "",
    "Import every component from `@greptile/ui`. Read \"Don't use when\" before picking one. If nothing here fits, don't build it: record a gap (see SKILL.md).",
    "",
    "| Component | What it's for |",
    "| --- | --- |",
    ...contracts.map((c) => `| [${c.name}](${anchor(c.name)}) | ${c.purpose} |`),
    "",
  ];
  for (const c of contracts) {
    out.push(`## ${c.name}`, "", c.purpose, "", "**Use when**", ...c.useWhen.map((u) => `- ${u}`), "");
    if (c.avoidWhen.length) {
      out.push("**Don't use when**", ...c.avoidWhen.map((a) => `- ${a.when}: use [${a.use}](${anchor(a.use)})`), "");
    }
    out.push("```tsx", c.example, "```", "");
  }
  return out.join("\n");
}

function llmsTxt(): string {
  return [
    "# @greptile/ui",
    "",
    "> React components built on Base UI and styled only with design tokens. Apps import from `@greptile/ui` and never restyle components.",
    "",
    "## Docs",
    "",
    "- [Components](skills/use-greptile-ui/components.md): every component, when to use it, when not to, and an example",
    "- [Rules for apps](skills/use-greptile-ui/SKILL.md): how to build UI with the library and what to do when nothing fits",
    "- [Design](DESIGN.md): intent and the token classes",
    "",
    "## Components",
    "",
    ...contracts.map((c) => `- ${c.name}: ${c.purpose}`),
    "",
  ].join("\n");
}

// ---------- API report ----------
function apiReport(): string {
  const tmp = join(root, ".api-tmp");
  rmSync(tmp, { recursive: true, force: true });
  execFileSync(join(root, "node_modules/.bin/tsc"), ["-p", "tsconfig.api.json"], { cwd: root, stdio: "inherit" });
  const files: string[] = [];
  const collect = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const path = join(dir, entry.name);
      if (entry.isDirectory()) collect(path);
      else if (entry.name.endsWith(".d.ts")) files.push(path);
    }
  };
  collect(tmp);
  const out = [
    "<!-- Generated by scripts/generate.ts from the declarations reachable from src/index.ts. -->",
    "<!-- Review every change to this file: a new prop or variant is a design decision. -->",
    "# @greptile/ui public API",
    "",
  ];
  for (const file of files.sort()) {
    out.push(`## ${relative(tmp, file)}`, "", "```ts", readFileSync(file, "utf8").trim(), "```", "");
  }
  rmSync(tmp, { recursive: true, force: true });
  return out.join("\n");
}

// ---------- write or check ----------
const outputs = new Map<string, string>([["src/theme.css", themeCss()]]);
if (existsSync(join(root, "DESIGN.md"))) outputs.set("DESIGN.md", replaceBlock(readFileSync(join(root, "DESIGN.md"), "utf8"), "tokens", tokenTables()));
if (config.contracts) {
  outputs.set("skills/use-greptile-ui/components.md", componentsMd());
  outputs.set("llms.txt", llmsTxt());
}
if (config.api) outputs.set("api/greptile-ui.api.md", apiReport());

const stale: string[] = [];
for (const [path, content] of outputs) {
  const full = join(root, path);
  const current = existsSync(full) ? readFileSync(full, "utf8") : null;
  if (current === content) continue;
  if (check) stale.push(path);
  else {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, content);
    console.log(`wrote ${path}`);
  }
}

if (stale.length) {
  console.error(`Generated files are out of date: ${stale.join(", ")}.\nEdit their sources (tokens/, contracts, exports), then run \`bun run generate\`.`);
  process.exit(1);
}
