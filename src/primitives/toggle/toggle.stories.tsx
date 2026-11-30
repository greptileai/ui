import { PushPinIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { Toggle } from "./toggle";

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
        <PushPinIcon aria-hidden weight="bold" className="size-4" />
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
