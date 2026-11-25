// Generates skills/use-greptile-ui/components.md from the contracts and examples. `--check` fails if it is stale instead
// of writing it.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { layers, type Contract, type Layer } from "../src/contract";

const root = join(import.meta.dir, "..");
const check = process.argv.includes("--check");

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

// Write it, or with --check fail if it is stale.
const path = "skills/use-greptile-ui/components.md";
const full = join(root, path);
const content = componentsMd();
if (existsSync(full) && readFileSync(full, "utf8") === content) process.exit(0);
if (check) {
  console.error(`${path} is out of date. Edit its sources (the contracts and examples), then run \`bun run generate\`.`);
  process.exit(1);
}
mkdirSync(dirname(full), { recursive: true });
writeFileSync(full, content);
console.log(`wrote ${path}`);
