import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { componentName, layerDir, layerEntry, layers, readDoc, requiredStories, type ComponentDoc, type Layer } from "../component-doc";

const root = join(import.meta.dir, "../..");
const problems: string[] = [];
const docs: (ComponentDoc & { name: string; layer: Layer })[] = [];
const folders = new Map<string, string>();

const needsClient = /from "@base-ui\/react|\buse[A-Z]\w*\(|\bcreateContext\(|\bon[A-Z]\w*=\{\s*\(/;
const declaresClient = /^"use client";/;
const readsClassName = /\bclassName\b(?!\s*=)/;
const classNameBeforeSpread = /className=(?:"[^"]*"|\{[^}]*\})\s*\{\.\.\./;
const unstrippedSpread = /\{\.\.\.(?!strip\()[^}]*\}/;
const importsPrimitive = /from\s+"\.\.\/\.\.\/primitives\//;
const exportedPart = /^export function (\w+)/gm;

for (const layer of layers) {
  const dir = join(root, "src", layerDir(layer));
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).sort()) {
    if (name === "index.ts") continue;
    const path = `src/${layerDir(layer)}/${name}`;
    if (folders.has(name)) problems.push(`${path}: ${folders.get(name)} has the same name; a name can live in only one layer`);
    folders.set(name, path);

    const at = (suffix: string) => join(dir, name, `${name}${suffix}`);
    for (const suffix of [".tsx", ".example.tsx", ".stories.tsx"]) {
      if (!existsSync(at(suffix))) problems.push(`${path}: missing ${name}${suffix}`);
    }

    if (existsSync(at(".tsx"))) {
      const source = readFileSync(at(".tsx"), "utf8");
      if (needsClient.test(source) && !declaresClient.test(source)) {
        problems.push(`${name}.tsx: uses Base UI, hooks, context or event handlers, so its first line must be "use client";`);
      }
      const code = source.replace(/"className"/g, "").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "");
      if (readsClassName.test(code)) problems.push(`${name}.tsx: reads a className prop; components set their own and accept none`);
      if (classNameBeforeSpread.test(code)) problems.push(`${name}.tsx: spreads props after className, so a passed-in className would win`);
      const bareSpread = layer === "primitive" ? unstrippedSpread.exec(code) : null;
      if (bareSpread) {
        problems.push(`${name}.tsx: spreads ${bareSpread[0]} as it is; write {...strip(props)} so a className, style or render cast past the types never reaches Base UI`);
      }
      for (const [, part] of code.matchAll(exportedPart)) {
        if (!new RegExp(`^export type ${part}Props\\b`, "m").test(code)) {
          problems.push(`${name}.tsx: exports ${part} without its props type; add \`export type ${part}Props = ...\` above it and use it in the signature`);
        }
      }
      if (layer === "composite" && !importsPrimitive.test(code)) {
        problems.push(
          `${name}.tsx: a composite assembles primitives, but this one imports none from src/primitives/. If it's a new Base UI part or element, it's a primitive.`,
        );
      }
    }
    const entry = layerEntry(layer).module;
    if (existsSync(at(".example.tsx")) && !readFileSync(at(".example.tsx"), "utf8").includes(`from "${entry}"`)) {
      problems.push(`${name}.example.tsx: import components from "${entry}", exactly as an app would`);
    }
    if (!existsSync(at(".tsx"))) continue;

    const doc = readDoc(readFileSync(at(".tsx"), "utf8"), componentName(name));
    if ("problem" in doc) {
      problems.push(`${name}.tsx: ${doc.problem}`);
      continue;
    }
    docs.push({ ...doc, name: componentName(name), layer });
    if (!existsSync(at(".stories.tsx"))) continue;
    const stories = await import(at(".stories.tsx"));
    for (const story of requiredStories[doc.kind]) {
      if (!(story in stories)) problems.push(`${name}.stories.tsx: missing the "${story}" story every ${doc.kind} component needs`);
    }
  }
}

if (!existsSync(join(root, "skills/use-greptile-ui/SKILL.md"))) problems.push("skills/use-greptile-ui/SKILL.md is missing: apps would get a skill with no instructions");
if (/ui-local\/[\w-]/.test(readFileSync(join(root, "app-kit/ui-gaps.md"), "utf8"))) {
  problems.push("app-kit/ui-gaps.md names a file in a ui-local/ folder; lint/gaps.ts would accept an app's file of that name without an entry");
}

const names = new Set([...folders.keys()].map(componentName));
const indexes = new Map(layers.map((layer) => [layer, layerEntry(layer).index]));
for (const d of docs) {
  const indexPath = indexes.get(d.layer)!;
  const index = existsSync(join(root, indexPath)) ? readFileSync(join(root, indexPath), "utf8") : "";
  for (const a of d.avoidWhen) {
    if (!names.has(a.use)) problems.push(`${d.name}: its comment says to use ${a.use} instead, but there's no ${a.use} component`);
  }
  if (!new RegExp(`\\b${d.name}\\b`).test(index)) problems.push(`${d.name} isn't exported from ${indexPath}`);
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join("\n"));
  console.error("\nSee .agents/skills/add-component/SKILL.md.");
  process.exit(1);
}
console.log(`components: ${docs.length} complete`);
