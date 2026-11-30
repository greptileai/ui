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

export const Indeterminate: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Checkbox label="All files" indeterminate />
      <div className="flex flex-col gap-2 pl-6">
        <Checkbox label="Source files" defaultChecked />
        <Checkbox label="Test files" />
      </div>
      <Checkbox label="Disabled" indeterminate disabled />
    </div>
  ),
};
