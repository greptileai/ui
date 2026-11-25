import type { Story } from "../../stories";
import * as Field from "../field/field";
import { Switch } from "./switch";

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Switch label="Email notifications" />
      <Switch label="Desktop notifications" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Switch label="Email notifications" disabled />
      <Switch label="Desktop notifications" defaultChecked disabled />
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root name="publicLink" invalid>
      <Switch label="Anyone with the link can view" defaultChecked />
      <Field.Error>Your workspace admin has turned off public links.</Field.Error>
    </Field.Root>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Switch
        label="Let people outside the workspace view this project, its files, and its comment history with a link"
        defaultChecked
      />
    </div>
  ),
};

function Mode({ dark }: { dark?: boolean }) {
  return (
    <section data-field-preview={dark ? "Dark" : "Light"} className={dark ? "grid gap-4 rounded-lg p-4 scheme-dark" : "grid gap-4 rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      <Default.render />
      <Disabled.render />
    </section>
  );
}

export const Studio: Story = {
  render: () => <div className="grid gap-4 lg:grid-cols-2"><Mode /><Mode dark /></div>,
};
