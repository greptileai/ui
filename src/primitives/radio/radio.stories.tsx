import type { Story } from "../../stories";
import * as Radio from "./radio";

function Options({ disabled, invalid }: { disabled?: boolean; invalid?: boolean }) {
  return (
    <Radio.Root aria-label="Digest frequency" defaultValue="weekly" disabled={disabled}>
      <Radio.Item value="daily" label="Daily" aria-invalid={invalid} />
      <Radio.Item value="weekly" label="Weekly" aria-invalid={invalid} />
    </Radio.Root>
  );
}

export const Default: Story = { render: () => <Options /> };
export const Disabled: Story = { render: () => <Options disabled /> };
export const Invalid: Story = { render: () => <Options invalid /> };
export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Radio.Root aria-label="Digest frequency" defaultValue="weekly">
        <Radio.Item value="weekly" label="Send me one digest of all updates from projects I follow each week" />
      </Radio.Root>
    </div>
  ),
};

export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Options />
        <Options disabled />
      </section>
      <section data-field-preview="Dark" className="grid gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Options />
        <Options disabled />
      </section>
    </div>
  ),
};
