import type { Story } from "../../stories";
import { Button } from "./button";

const variants = [
  ["primary", "Primary"],
  ["secondary", "Secondary"],
  ["ghost", "Ghost"],
  ["danger", "Danger"],
  ["green", "Green"],
  ["lichen", "Lichen"],
  ["axolotl", "Axolotl"],
  ["pollen", "Pollen"],
  ["pond", "Pond"],
  ["tree-frog", "Tree Frog"],
] as const;

function ArrowUp() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 fill-none stroke-current"
      viewBox="0 0 16 16"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
    </svg>
  );
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      {variants.map(([variant, label]) => (
        <Button key={variant} variant={variant}>
          {label}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="compact">Compact</Button>
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Upload">
        <ArrowUp />
      </Button>
    </div>
  ),
};

export const Icons: Story = {
  render: () => (
    <div className="inline-grid grid-cols-3 items-center justify-items-start gap-x-6 gap-y-2">
      {variants.map(([variant, label]) => [
        <Button key={`${variant}-label`} size="compact" variant={variant}>
          {label}
        </Button>,
        <Button key={`${variant}-icon`} size="compact" variant={variant} leadingIcon={<ArrowUp />}>
          {label}
        </Button>,
        <Button key={`${variant}-only`} size="icon" variant={variant} aria-label={`Upload (${label})`}>
          <ArrowUp />
        </Button>,
      ])}
    </div>
  ),
};

export const Loading: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button variant="primary" loading>
        Saving
      </Button>
      <Button leadingIcon={<ArrowUp />} loading>
        Uploading
      </Button>
      <Button size="icon" aria-label="Uploading" loading>
        <ArrowUp />
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button variant="primary" disabled>
        Save
      </Button>
      <Button disabled>Cancel</Button>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Button>Export every project and its full history as a spreadsheet</Button>
    </div>
  ),
  viewport: "mobile",
};
