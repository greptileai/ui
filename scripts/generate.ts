import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { componentName, layers, readDoc } from "./component-doc";

const root = join(import.meta.dir, "..");
const check = process.argv.includes("--check");

const rows: string[] = [];
for (const layer of layers) {
  const dir = join(root, `src/${layer}s`);
  const found: { name: string; row: string }[] = [];
  for (const id of existsSync(dir) ? readdirSync(dir) : []) {
    const file = join(dir, id, `${id}.tsx`);
    if (!existsSync(file)) continue;
    const name = componentName(id);
    const doc = readDoc(readFileSync(file, "utf8"), name);
    if ("problem" in doc) {
      console.error(`src/${layer}s/${id}/${id}.tsx: ${doc.problem}. Run \`bun run check\` for the format.`);
      process.exit(1);
    }
    found.push({ name, row: `| ${name} | ${layer} | ${doc.purpose} | \`src/${layer}s/${id}/\` |` });
  }
  rows.push(...found.sort((a, b) => a.name.localeCompare(b.name)).map(({ row }) => row));
}

const content = [
  "<!-- Generated from the component comments in src/composites/ and src/primitives/ by scripts/generate.ts. Do not edit. -->",
  "# @greptile/ui components",
  "",
  "Import every component from `@greptile/ui`. Prefer a composite when one fits: it's the standard pattern, already assembled from primitives. If nothing here fits, build the smallest stand-in in the app's `ui-local/` folder and record it in `ui-gaps.md` (see SKILL.md).",
  "",
  "Each component is a folder in `node_modules/@greptile/ui/`. Before you use one, open two files in its folder:",
  "",
  "- `<name>.tsx`: the comment above the component, or above `Root` for one with parts, says when to use it and what to use instead.",
  "- `<name>.example.tsx`: the usage to copy.",
  "",
  "| Component | Layer | What it's for | Folder |",
  "| --- | --- | --- | --- |",
  ...rows,
  "",
].join("\n");

const path = "skills/use-greptile-ui/components.md";
const full = join(root, path);
if (existsSync(full) && readFileSync(full, "utf8") === content) process.exit(0);
if (check) {
  console.error(`${path} is out of date. Run \`bun run generate\`.`);
  process.exit(1);
}
mkdirSync(dirname(full), { recursive: true });
writeFileSync(full, content);
console.log(`wrote ${path}`);
