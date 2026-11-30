import { readFileSync } from "node:fs";
import { join } from "node:path";
import ts from "typescript";

const root = join(import.meta.dir, "../..");
const fixture = join(import.meta.dir, "fixtures/part-props.tsx");

const config = ts.getParsedCommandLineOfConfigFile(join(root, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
if (!config) throw new Error("couldn't read tsconfig.json");
const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram([fixture], config.options));

const lines = readFileSync(fixture, "utf8").split("\n");
const refusedProp = (line: number) => /\/\/ refused: (\w+)$/.exec(lines[line - 1] ?? "")?.[1];

const problems: string[] = [];
const refusedLines = new Set<number>();
for (const d of diagnostics) {
  const message = ts.flattenDiagnosticMessageText(d.messageText, " ");
  if (d.file?.fileName !== fixture || d.start === undefined) {
    problems.push(`- ${message}`);
    continue;
  }
  const line = d.file.getLineAndCharacterOfPosition(d.start).line + 1;
  const prop = refusedProp(line);
  // An error counts only when it's about the line's prop: on the attribute itself, or on a spread that carries it.
  const aboutProp = prop !== undefined && (d.file.text.slice(d.start, d.start + (d.length ?? 0)) === prop || message.includes(`property '${prop}'`));
  if (aboutProp) refusedLines.add(line);
  else problems.push(`- line ${line}: ${prop ? `fails for a reason other than ${prop}` : "the types refuse this, but apps need it"}: ${message}`);
}
lines.forEach((text, index) => {
  const prop = refusedProp(index + 1);
  if (prop && !refusedLines.has(index + 1)) problems.push(`- line ${index + 1}: the types let ${prop} through: ${text.trim()}`);
});

if (problems.length) {
  console.error(`${problems.join("\n")}\n\nscripts/check/fixtures/part-props.tsx tests what parts accept. See Part in src/part.ts.`);
  process.exit(1);
}
console.log("props: parts refuse styling, behavior attributes and unnamed event handlers");
