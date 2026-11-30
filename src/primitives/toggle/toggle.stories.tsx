import type { Story } from "../../stories";
import { Toggle } from "./toggle";

function Pin() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 fill-none stroke-current"
      viewBox="0 0 16 16"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 2.5h4M7 2.5v4L4.5 9h7L9 6.5v-4M8 9v4.5" />
    </svg>
  );
}

export const Variants: Story = {
  render: () => (
    <div className="inline-grid grid-cols-2 justify-items-start gap-2">
      <Toggle>Owners</Toggle>
      <Toggle defaultPressed>Owners</Toggle>
      <Toggle variant="secondary">Pause</Toggle>
      <Toggle variant="secondary" defaultPressed>
        Pause
      </Toggle>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="compact">Compact</Toggle>
      <Toggle size="sm">Small</Toggle>
      <Toggle size="md" defaultPressed>
        Medium
      </Toggle>
      <Toggle size="lg">Large</Toggle>
      <Toggle size="icon" aria-label="Pin">
        <Pin />
      </Toggle>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-2">
      <Toggle disabled>Owners</Toggle>
      <Toggle disabled defaultPressed>
        High activity
      </Toggle>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Toggle defaultPressed>Members who ran a review in the last thirty days</Toggle>
    </div>
  ),
  viewport: "mobile",
};
