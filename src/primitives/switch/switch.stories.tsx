import type { Meta, Story } from "../../stories";
import * as Field from "../field/field";
import { Switch } from "./switch";

export default { title: "Switch", component: Switch } satisfies Meta;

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
