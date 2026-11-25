// Generates every derived file from its source. `--check` fails if any is stale instead of writing.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { layers, type Contract, type Layer } from "../src/contract";

const root = join(import.meta.dir, "..");
const check = process.argv.includes("--check");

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
  const lines: string[] = ["--*: initial;"];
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
// The layer comes from the folder a contract lives in. Composites are listed first: agents should prefer one when it fits.
// Each entry carries its example's source, inlined as written so agents copy code that typechecks.
type Entry = Contract & { layer: Layer; example: string };
const contracts: Entry[] = [];
for (const layer of layers) {
  const dir = join(root, `src/${layer}s`);
  const found: Entry[] = [];
  for (const name of existsSync(dir) ? readdirSync(dir).sort() : []) {
    const file = join(dir, name, `${name}.contract.ts`);
    const example = join(dir, name, `${name}.example.tsx`);
    if (!existsSync(file)) continue;
    found.push({ ...(await import(file)).default, layer, example: existsSync(example) ? readFileSync(example, "utf8").trimEnd() : "" });
  }
  contracts.push(...found.sort((a, b) => a.name.localeCompare(b.name)));
}
const inLayer = (layer: Layer) => contracts.filter((c) => c.layer === layer);
const anchor = (name: string) => `#${name.toLowerCase()}`;
const sections: Record<Layer, { title: string; intro: string }> = {
  composite: { title: "Composites", intro: "Standard patterns, already assembled from primitives. Prefer one when it fits." },
  primitive: { title: "Primitives", intro: "The building blocks. Use them when no composite fits." },
};

function componentsMd(): string {
  const out = [
    "<!-- Generated from the contracts and examples in src/composites/ and src/primitives/ by scripts/generate.ts. Do not edit. -->",
    "# @greptile/ui components",
    "",
    "Import every component from `@greptile/ui`. Prefer a composite when one fits: it's the standard pattern, already assembled from primitives. Read \"Don't use when\" before picking one. If nothing here fits, build the smallest stand-in in `src/ui-local/` and record it in `ui-gaps.md` (see SKILL.md).",
    "",
    "| Component | Layer | What it's for |",
    "| --- | --- | --- |",
    ...contracts.map((c) => `| [${c.name}](${anchor(c.name)}) | ${c.layer} | ${c.purpose} |`),
    "",
  ];
  for (const layer of layers) {
    out.push(`## ${sections[layer].title}`, "", sections[layer].intro, "");
    for (const c of inLayer(layer)) {
      out.push(`### ${c.name}`, "", c.purpose, "", "**Use when**", ...c.useWhen.map((u) => `- ${u}`), "");
      if (c.avoidWhen.length) {
        out.push("**Don't use when**", ...c.avoidWhen.map((a) => `- ${a.when}: use [${a.use}](${anchor(a.use)})`), "");
      }
      out.push("```tsx", c.example, "```", "");
    }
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
    ...layers.flatMap((layer) => [
      `## ${sections[layer].title}`,
      "",
      sections[layer].intro,
      "",
      ...inLayer(layer).map((c) => `- ${c.name}: ${c.purpose}`),
      "",
    ]),
  ].join("\n");
}

// ---------- write or check ----------
const outputs = new Map<string, string>([
  ["src/theme.css", themeCss()],
  ["DESIGN.md", replaceBlock(readFileSync(join(root, "DESIGN.md"), "utf8"), "tokens", tokenTables())],
  ["skills/use-greptile-ui/components.md", componentsMd()],
  ["llms.txt", llmsTxt()],
]);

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
