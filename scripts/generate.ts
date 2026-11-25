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
const groups: Record<string, { namespace: string; title: string; utilities: string; note?: string }> = {
  color: { namespace: "color", title: "Color", utilities: "`bg-*`, `text-*`, `border-*`, `ring-*`" },
  space: { namespace: "spacing", title: "Spacing", utilities: "`p-*`, `m-*`, `gap-*`, `inset-*`, `h-*`, `w-*`, `size-*`" },
  radius: {
    namespace: "radius",
    title: "Radius",
    utilities: "`rounded-*`",
    note: "`rounded-full` is allowed too: pills, avatars, switch tracks.",
  },
  container: { namespace: "container", title: "Width", utilities: "`max-w-*`, `w-*`" },
  breakpoint: { namespace: "breakpoint", title: "Breakpoints", utilities: "`sm:`, `md:`, `lg:`" },
  text: { namespace: "text", title: "Text size", utilities: "`text-*` (sets line height too)" },
  weight: { namespace: "font-weight", title: "Font weight", utilities: "`font-*`" },
  shadow: { namespace: "shadow", title: "Shadow", utilities: "`shadow-*`" },
  ease: { namespace: "ease", title: "Easing", utilities: "`ease-*`" },
  duration: {
    namespace: "transition-duration",
    title: "Duration",
    utilities: "`duration-*`",
    note: "Library components only. App lint bans `ease-*`, `duration-*` and `delay-*`, so an app's `transition` keeps the app's default timing.",
  },
};

/** The theme variables a token defines, as `[name, value]` pairs. */
function variables(t: Token): [string, string][] {
  const g = groups[t.group];
  if (!g) throw new Error(`Token group "${t.group}" has no Tailwind namespace (${t.path})`);
  if (t.group === "text") {
    const v = resolve(t.value);
    return [[`--text-${t.name}`, dim(v.fontSize)], [`--text-${t.name}--line-height`, String(v.lineHeight)]];
  }
  return [[`--${g.namespace}-${t.name}`, cssValue(t)]];
}

// ---------- Tailwind's own theme ----------
// The library must not change a class the app already uses. A token whose name Tailwind's default theme also has
// must have Tailwind's value; theme.css then leaves it to Tailwind and adds only the names Tailwind doesn't have.
const tailwind = new Map<string, string>();
const tailwindTheme = readFileSync(join(root, "node_modules/tailwindcss/theme.css"), "utf8");
for (const [, name, value] of tailwindTheme.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
  if (!tailwind.has(name)) tailwind.set(name, value.replace(/\s+/g, " ").trim());
}

/** A length in px at the default 16px root, so `16px` and `1rem` compare equal. */
function px(value: string): number | undefined {
  const match = /^(-?[\d.]+)(px|rem)$/.exec(value);
  return match ? Number(match[1]) * (match[2] === "rem" ? 16 : 1) : undefined;
}

/** Tailwind's default for a theme variable; spacing steps come from its `--spacing` multiplier. */
function tailwindDefault(name: string): string | undefined {
  const step = /^--spacing-(\d+)$/.exec(name);
  if (step) return `${Number(step[1]) * (px(tailwind.get("--spacing")!) ?? 0)}px`;
  return tailwind.get(name);
}

/** Whether each token's names are Tailwind's; throws when a shared name would change Tailwind's value. */
const shared = new Map<Token, boolean>();
for (const t of tokens.values()) {
  if (t.group === "base") continue;
  const defaults = variables(t).map(([name, value]) => ({ name, value, tw: tailwindDefault(name) }));
  for (const { name, value, tw } of defaults) {
    if (tw === undefined || tw === value || (px(tw) !== undefined && px(tw) === px(value))) continue;
    throw new Error(
      `Token ${t.path} would change Tailwind's ${name} from ${tw} to ${value}, and with it a class apps already use. Rename the token or give it Tailwind's value.`,
    );
  }
  shared.set(t, defaults.every((d) => d.tw !== undefined));
}

/** The font classes apps keep using with their own values. Lint accepts them; the library never sets them. */
const appFonts = ["--font-sans", "--font-mono"];

const generatedBy = "/* Generated from tokens/ by scripts/generate.ts. Edit the tokens, then run `bun run generate`. */";

/** What apps import after Tailwind: only names Tailwind doesn't have, plus the library's source for class detection. */
function themeCss(): string {
  const lines = [...shared].filter(([, isShared]) => !isShared).flatMap(([t]) => variables(t).map(([name, value]) => `${name}: ${value};`));
  return [
    generatedBy,
    "/*",
    " * Apps import it after Tailwind:",
    ' *   @import "tailwindcss";',
    ' *   @import "@greptile/ui/theme.css";',
    " * It only adds. Token names Tailwind also has (spacing, radius, breakpoints, some widths and weights) are left to",
    " * Tailwind, which has the same values, and fonts and default transition timing stay the app's. So no class the app",
    " * already uses changes. Lint narrows app code to the tokens with lint/strict.css instead.",
    " */",
    "",
    "/* The library's components, so the classes they use are generated. */",
    '@source "./";',
    "",
    "@theme {",
    ...lines.map((l) => `  ${l}`),
    "}",
    "",
  ].join("\n");
}

/** Lint's entry point: Tailwind with its default theme switched off and only the tokens, so lint flags anything else. */
function strictCss(): string {
  const lines = [...shared.keys()].flatMap((t) => variables(t).map(([name, value]) => `${name}: ${value};`));
  const fonts = appFonts.map((name) => `${name}: ${tailwind.get(name)};`);
  return [
    generatedBy,
    "/*",
    " * The better-tailwindcss `entryPoint` for lint. Nothing imports it at runtime: apps import src/theme.css after",
    " * Tailwind and keep Tailwind's defaults. Here the default theme is switched off and only the tokens exist, so lint",
    " * flags a class that isn't a token, such as bg-blue-500.",
    " */",
    '@import "tailwindcss";',
    "",
    "@theme {",
    "  --*: initial;",
    ...lines.map((l) => `  ${l}`),
    "  /* The app's own fonts, with Tailwind's values: lint accepts font-sans and font-mono; the library sets neither. */",
    ...fonts.map((l) => `  ${l}`),
    "}",
    "",
  ].join("\n");
}

const code = (names: string[]) => names.map((n) => `\`${n}\``).join(", ");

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
    const own = rows.filter((t) => shared.get(t));
    const notes = [
      own.length === rows.length ? "Tailwind's own names and values." : own.length ? `Tailwind's own: ${code(own.map((t) => t.name))}.` : "",
      g.note ?? "",
    ].filter(Boolean);
    out.push(...(notes.length ? ["", notes.join(" ")] : []), "");
    if (group === "text") {
      out.push(
        "### Font family: `font-sans`, `font-mono`",
        "",
        "The app's own fonts. The library sets none: components inherit the app's font.",
        "",
      );
    }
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
    "Import every component from `@greptile/ui`. Prefer a composite when one fits: it's the standard pattern, already assembled from primitives. Read \"Don't use when\" before picking one. If nothing here fits, build the smallest stand-in in the app's `ui-local/` folder and record it in `ui-gaps.md` (see SKILL.md).",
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

// ---------- write or check ----------
const outputs = new Map<string, string>([
  ["src/theme.css", themeCss()],
  ["lint/strict.css", strictCss()],
  ["DESIGN.md", replaceBlock(readFileSync(join(root, "DESIGN.md"), "utf8"), "tokens", tokenTables())],
  ["skills/use-greptile-ui/components.md", componentsMd()],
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
