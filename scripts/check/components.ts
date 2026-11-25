// Every component folder, in either layer, is complete: component, contract, example, and the stories its kind requires.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { layers, requiredStories, type Contract } from "../../src/contract";

const root = join(import.meta.dir, "../..");
const problems: string[] = [];
const contracts: Contract[] = [];
const folders = new Map<string, string>();

/**
 * A module that runs in the browser must say so for React Server Components (Next.js App Router):
 * Base UI, hooks, context, or an event handler it creates. Presentational modules such as Badge stay server-safe.
 */
const needsClient = /from "@base-ui\/react|\buse[A-Z]\w*\(|\bcreateContext\(|\bon[A-Z]\w*=\{\s*\(/;
const declaresClient = /^"use client";/;
/** `className` may only be written as a JSX attribute: a component that reads one is accepting it. */
const readsClassName = /\bclassName\b(?!\s*=)/;
/** A spread after the component's own className would let a passed-in one win. */
const classNameBeforeSpread = /className=(?:"[^"]*"|\{[^}]*\})\s*\{\.\.\./;
/** A primitive passes its props to Base UI only through `strip` (src/part.ts). */
const unstrippedSpread = /\{\.\.\.(?!strip\()[^}]*\}/;
/** A composite is built from primitives, so it imports at least one. */
const importsPrimitive = /from\s+"\.\.\/\.\.\/primitives\//;

for (const layer of layers) {
  const dir = join(root, `src/${layer}s`);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).sort()) {
    const path = `src/${layer}s/${name}`;
    if (folders.has(name)) problems.push(`${path}: ${folders.get(name)} has the same name; a name can live in only one layer`);
    folders.set(name, path);

    const at = (suffix: string) => join(dir, name, `${name}${suffix}`);
    for (const suffix of [".tsx", ".contract.ts", ".example.tsx", ".stories.tsx"]) {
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
      if (layer === "composite" && !importsPrimitive.test(code)) {
        problems.push(
          `${name}.tsx: a composite assembles primitives, but this one imports none from src/primitives/. If it's a new Base UI part or element, it's a primitive.`,
        );
      }
    }
    if (existsSync(at(".example.tsx")) && !readFileSync(at(".example.tsx"), "utf8").includes('from "@greptile/ui"')) {
      problems.push(`${name}.example.tsx: import components from "@greptile/ui", exactly as an app would`);
    }
    if (!existsSync(at(".contract.ts"))) continue;

    const contract: Contract = (await import(at(".contract.ts"))).default;
    contracts.push(contract);
    if (!contract.purpose?.trim()) problems.push(`${name}.contract.ts: "purpose" is empty`);
    if (!contract.useWhen?.length) problems.push(`${name}.contract.ts: "useWhen" is empty`);

    const required = requiredStories[contract.kind];
    if (!required) {
      problems.push(`${name}.contract.ts: unknown kind "${contract.kind}"`);
      continue;
    }
    if (!existsSync(at(".stories.tsx"))) continue;
    const stories = await import(at(".stories.tsx"));
    for (const story of required) {
      if (!(story in stories)) problems.push(`${name}.stories.tsx: missing the "${story}" story every ${contract.kind} component needs`);
    }
  }
}

// The shipped app skill must be whole: instructions plus the generated component index.
if (!existsSync(join(root, "skills/use-greptile-ui/SKILL.md"))) problems.push("skills/use-greptile-ui/SKILL.md is missing: apps would get a skill with no instructions");
// The gap register template must not name a stand-in, or an app's real file of that name would pass unregistered.
if (/ui-local\/[\w-]/.test(readFileSync(join(root, "app-kit/ui-gaps.md"), "utf8"))) {
  problems.push("app-kit/ui-gaps.md names a file in a ui-local/ folder; lint/gaps.ts would accept an app's file of that name without an entry");
}

const names = new Set(contracts.map((c) => c.name));
const index = readFileSync(join(root, "src/index.ts"), "utf8");
for (const c of contracts) {
  for (const a of c.avoidWhen) {
    if (!names.has(a.use)) problems.push(`${c.name} contract: avoidWhen points to "${a.use}", which isn't a component`);
  }
  if (!new RegExp(`\\b${c.name}\\b`).test(index)) problems.push(`${c.name} isn't exported from src/index.ts`);
}

if (problems.length) {
  console.error(problems.map((p) => `- ${p}`).join("\n"));
  console.error("\nSee .agents/skills/add-component/SKILL.md.");
  process.exit(1);
}
console.log(`components: ${contracts.length} complete`);
