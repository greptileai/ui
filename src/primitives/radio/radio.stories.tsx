import type { Story } from "../../stories";
import * as Field from "../field/field";
import * as Radio from "./radio";

export const Default: Story = {
  render: () => (
    <Radio.Root aria-label="Digest frequency" name="frequency" defaultValue="weekly">
      <Radio.Item value="daily" label="Daily" />
      <Radio.Item value="weekly" label="Weekly" />
      <Radio.Item value="monthly" label="Monthly" />
    </Radio.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Radio.Root aria-label="Digest frequency" defaultValue="weekly" disabled>
        <Radio.Item value="daily" label="Daily" />
        <Radio.Item value="weekly" label="Weekly" />
      </Radio.Root>
      <Radio.Root aria-label="Visibility" defaultValue="private">
        <Radio.Item value="private" label="Private" />
        <Radio.Item value="public" label="Public (needs an admin)" disabled />
      </Radio.Root>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <Field.Root name="frequency" invalid>
      <Radio.Root aria-label="Digest frequency" required>
        <Radio.Item value="daily" label="Daily" />
        <Radio.Item value="weekly" label="Weekly" />
      </Radio.Root>
      <Field.Error>Choose how often to send the digest.</Field.Error>
    </Field.Root>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Radio.Root aria-label="Digest contents" defaultValue="all">
        <Radio.Item value="all" label="Send me one digest of all updates from every project I follow, each week" />
        <Radio.Item value="mentions" label="Only send updates that mention me or a team I belong to" />
      </Radio.Root>
    </div>
  ),
};
