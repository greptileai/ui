import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const root = join(import.meta.dir, "../..");
const fixture = join(import.meta.dir, "fixtures/part-props.tsx");

const config = ts.getParsedCommandLineOfConfigFile(join(root, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
if (!config) throw new Error("couldn't read tsconfig.json");
const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram([fixture], config.options));

const failing = new Set<number>();
const problems: string[] = [];
for (const d of diagnostics) {
  if (d.file?.fileName !== fixture || d.start === undefined) {
    problems.push(`- ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
    continue;
  }
  failing.add(d.file.getLineAndCharacterOfPosition(d.start).line + 1);
}

readFileSync(fixture, "utf8")
  .split("\n")
  .forEach((line, index) => {
    const refused = line.endsWith("// refused");
    if (refused && !failing.has(index + 1)) problems.push(`- line ${index + 1}: the types let this through: ${line.trim()}`);
    if (!refused && failing.has(index + 1)) problems.push(`- line ${index + 1}: the types refuse this, but apps need it: ${line.trim()}`);
  });

if (problems.length) {
  console.error(`${problems.join("\n")}\n\nscripts/check/fixtures/part-props.tsx tests what parts accept. See Part in src/part.ts.`);
  process.exit(1);
}
console.log("props: parts refuse styling, behavior attributes and unnamed event handlers");
