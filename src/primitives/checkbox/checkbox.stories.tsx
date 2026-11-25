import type { Story } from "../../stories";
import * as Field from "../field/field";
import { Checkbox } from "./checkbox";

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox name="notifyOnComment" label="Email me when someone comments" />
      <Checkbox name="notifyOnMention" label="Email me when someone mentions me" defaultChecked />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox label="Email me when someone comments" disabled />
      <Checkbox label="Email me when someone mentions me" defaultChecked disabled />
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root name="terms" invalid>
      <Checkbox label="I agree to the terms of service" required />
      <Field.Error>Accept the terms to continue.</Field.Error>
    </Field.Root>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Checkbox
        label="Email me a weekly summary of every project I follow, including comments, status changes, and new files"
        defaultChecked
      />
    </div>
  ),
};

function StudioPanel({ dark = false }: { dark?: boolean }) {
  const mode = dark ? "Dark" : "Light";
  return (
    <section aria-label={mode} data-field-preview={mode} className={dark ? "rounded-lg p-4 scheme-dark" : "rounded-lg p-4 scheme-light"}>
      <h2 className="mb-4 text-caption text-field-muted">{mode}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {(["Unchecked", "Checked", "Mixed", "Disabled"] as const).map(state => (
          <div key={state}>
            <h3 className="mb-2 text-field-message text-field-muted">{state}</h3>
            <Checkbox label="Include related files" defaultChecked={state === "Checked"} indeterminate={state === "Mixed"} disabled={state === "Disabled"} />
          </div>
        ))}
      </div>
    </section>
  );
}

export const Studio: Story = {
  render: () => <div className="grid gap-4 lg:grid-cols-2"><StudioPanel /><StudioPanel dark /></div>,
};
