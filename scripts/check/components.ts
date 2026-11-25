// Every component folder, in either layer, is complete: component, contract, and the stories its kind requires.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { layers, requiredStories, type Contract } from "../../src/contract";

const root = join(import.meta.dir, "../..");
const problems: string[] = [];
const contracts: Contract[] = [];
const folders = new Map<string, string>();

for (const layer of layers) {
  const dir = join(root, `src/${layer}s`);
  if (!existsSync(dir)) continue;
  for (const name of readdirSync(dir).sort()) {
    const path = `src/${layer}s/${name}`;
    if (folders.has(name)) problems.push(`${path}: ${folders.get(name)} has the same name; a name can live in only one layer`);
    folders.set(name, path);

    const at = (suffix: string) => join(dir, name, `${name}${suffix}`);
    for (const suffix of [".tsx", ".contract.ts", ".stories.tsx"]) {
      if (!existsSync(at(suffix))) problems.push(`${path}: missing ${name}${suffix}`);
    }
    if (!existsSync(at(".contract.ts"))) continue;

    const contract: Contract = (await import(at(".contract.ts"))).default;
    contracts.push(contract);
    for (const field of ["purpose", "example"] as const) {
      if (!contract[field]?.trim()) problems.push(`${name}.contract.ts: "${field}" is empty`);
    }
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
