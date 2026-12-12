import { join } from "node:path";
import ts from "typescript";
import { checkMarkup } from "./markup";

// What parts accept, typechecked as a file that exists only in memory, so lint never sees its deliberate mistakes. Each
// line marked `// refused: <prop>` must fail on that prop, and every other line must pass.
const cases = `import { Button, Checkbox, Dialog, Field, Item, Menu, Select, SplitButton, Tabs } from "@greptile/ui";

const noop = () => {};

export const classes = <Button className="bg-danger">Delete</Button>; // refused: className
export const linkClass = <Button href="/report.txt" className="bg-danger">Download</Button>; // refused: className
export const tileClass = <Item.Root variant="tile" href="/apps" className="bg-danger">Apps</Item.Root>; // refused: className
export const rowClass = <Item.Root variant="row" onClick={noop} className="bg-danger">Tools</Item.Root>; // refused: className
export const cardDensity = <Item.Root variant="card" density="comfortable">Card</Item.Root>; // refused: density
export const rowDensity = <Item.Root variant="row" density="compact" onClick={noop}>Tools</Item.Root>; // refused: density
export const tileDensity = <Item.Root variant="tile" density="spacious" href="/apps">Apps</Item.Root>; // refused: density
export const plainDensity = <Item.Root variant="plain" density="spacious">Plain</Item.Root>; // refused: density
export const style = <Button style={{ color: "red" }}>Delete</Button>; // refused: style
export const render = <Button render={<a href="/docs" />}>Docs</Button>; // refused: render
export const clickableTitle = <Dialog.Title onClick={noop}>Rename</Dialog.Title>; // refused: onClick
export const itemKeyDown = <Menu.Item onKeyDown={noop}>Rename</Menu.Item>; // refused: onKeyDown
export const panelTabIndex = <Tabs.Panel value="overview" tabIndex={-1} />; // refused: tabIndex
export const nativeTooltip = <Button title="Delete project">Delete</Button>; // refused: title
export const role = <Button role="link">Docs</Button>; // refused: role
export const autoFocus = <Field.Input autoFocus />; // refused: autoFocus
export const html = <Dialog.Description dangerouslySetInnerHTML={{ __html: "<b>Hi</b>" }} />; // refused: dangerouslySetInnerHTML
export const hidden = <Select.Trigger hidden />; // refused: hidden
export const Spread = (props: { onClick: () => void; children: string }) => <Dialog.Title {...props} />; // refused: onClick
export const splitRoot = <SplitButton.Root className="bg-danger" />; // refused: className
export const splitAction = <SplitButton.Action style={{ color: "red" }}>Send</SplitButton.Action>; // refused: style
export const splitTrigger = <SplitButton.Trigger aria-label="Send options" render={<button />} />; // refused: render

export const click = <Button onClick={noop}>Save</Button>;
export const close = <Dialog.Close onClick={noop}>Done</Dialog.Close>;
export const item = <Menu.Item onClick={noop}>Rename</Menu.Item>;
export const splitClick = <SplitButton.Action onClick={noop}>Send</SplitButton.Action>;
export const input = <Field.Input name="email" onChange={noop} onBlur={noop} onKeyDown={noop} />;
export const checkbox = <Checkbox label="Email me" onCheckedChange={noop} onBlur={noop} />;
export const names = <Button id="pin" aria-label="Pin project" data-testid="pin">P</Button>;
export const root = <Dialog.Root open onOpenChange={noop} />;
export const tabs = <Tabs.Root defaultValue="overview" onValueChange={noop} />;
export const Forwarded = (props: Dialog.TitleProps) => <Dialog.Title {...props} />;
`;

const root = join(import.meta.dir, "../..");
const fixture = join(import.meta.dir, "part-props.tsx");

const config = ts.getParsedCommandLineOfConfigFile(join(root, "tsconfig.json"), {}, { ...ts.sys, onUnRecoverableConfigFileDiagnostic: () => {} });
if (!config) throw new Error("couldn't read tsconfig.json");
const host = ts.createCompilerHost(config.options);
const { fileExists, readFile, getSourceFile } = host;
host.fileExists = (name) => name === fixture || fileExists(name);
host.readFile = (name) => (name === fixture ? cases : readFile(name));
host.getSourceFile = (name, ...rest) => (name === fixture ? ts.createSourceFile(name, cases, ts.ScriptTarget.Latest, true) : getSourceFile(name, ...rest));
const diagnostics = ts.getPreEmitDiagnostics(ts.createProgram([fixture], config.options, host));

const lines = cases.split("\n");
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
  else problems.push(`- ${lines[line - 1]?.trim()}\n  ${prop ? `fails for a reason other than ${prop}` : "the types refuse this, but apps need it"}: ${message}`);
}
lines.forEach((text, index) => {
  const prop = refusedProp(index + 1);
  if (prop && !refusedLines.has(index + 1)) problems.push(`- ${text.trim()}\n  the types let ${prop} through`);
});

if (problems.length) {
  console.error(`${problems.join("\n")}\n\nThese cases in scripts/check/props.ts test what parts accept. See Part in src/part.ts.`);
  process.exit(1);
}
console.log("props: parts refuse styling, behavior attributes and unnamed event handlers");

checkMarkup();
