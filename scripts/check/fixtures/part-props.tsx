import { Button, Checkbox, Dialog, Field, Menu, Select, Tabs } from "@greptile/ui";

// scripts/check/props.ts typechecks this file: each line marked `// refused` must fail, and every other line must pass.

const noop = () => {};

export const className = <Button className="bg-danger">Delete</Button>; // refused
export const style = <Button style={{ color: "red" }}>Delete</Button>; // refused
export const render = <Button render={<a href="/docs" />}>Docs</Button>; // refused
export const clickableTitle = <Dialog.Title onClick={noop}>Rename</Dialog.Title>; // refused
export const itemKeyDown = <Menu.Item onKeyDown={noop}>Rename</Menu.Item>; // refused
export const panelTabIndex = <Tabs.Panel value="overview" tabIndex={-1} />; // refused
export const nativeTooltip = <Button title="Delete project">Delete</Button>; // refused
export const role = <Button role="link">Docs</Button>; // refused
export const autoFocus = <Field.Input autoFocus />; // refused
export const html = <Dialog.Description dangerouslySetInnerHTML={{ __html: "<b>Hi</b>" }} />; // refused
export const hidden = <Select.Trigger hidden />; // refused
export const Spread = (props: { onClick: () => void; children: string }) => <Dialog.Title {...props} />; // refused

export const click = <Button onClick={noop}>Save</Button>;
export const close = <Dialog.Close onClick={noop}>Done</Dialog.Close>;
export const item = <Menu.Item onClick={noop}>Rename</Menu.Item>;
export const input = <Field.Input name="email" onChange={noop} onBlur={noop} onKeyDown={noop} />;
export const checkbox = <Checkbox label="Email me" onCheckedChange={noop} onBlur={noop} />;
export const names = <Button id="pin" aria-label="Pin project" data-testid="pin">P</Button>;
export const root = <Dialog.Root open onOpenChange={noop} />;
export const tabs = <Tabs.Root defaultValue="overview" onValueChange={noop} />;
export const Forwarded = (props: Dialog.TitleProps) => <Dialog.Title {...props} />;
