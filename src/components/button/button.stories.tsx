import { useId, useState } from "react";
import type { Meta, Story } from "../../stories";
import { Button } from "./button";

const arrowUp = new URL("./arrow-up.svg", import.meta.url).href;

export default { title: "Button", component: Button } satisfies Meta;

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="primary">Continue</Button>
      <Button size="sm" variant="secondary">Save draft</Button>
      <Button size="sm" variant="ghost">Cancel</Button>
      <Button size="sm" variant="danger">Delete</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Button size="sm" disabled>Continue</Button>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="max-w-xs">
      <Button>Export every project and its full history as a spreadsheet</Button>
    </div>
  ),
};

export const Icon: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button size="icon" aria-label="Send message">
        <img src={arrowUp} alt="" />
      </Button>
      <Button size="icon" aria-label="Send message when ready" disabled>
        <img src={arrowUp} alt="" />
      </Button>
    </div>
  ),
};

function LoadingExample() {
  const [loading, setLoading] = useState(false);
  const labelId = useId();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        size="sm"
        variant="primary"
        loading={loading}
        aria-labelledby={labelId}
        onClick={() => setLoading(true)}
      >
        <span id={labelId}>{loading ? "Working…" : "Start work"}</span>
      </Button>
      <Button size="sm" onClick={() => setLoading(false)}>Reset example</Button>
    </div>
  );
}

export const Loading: Story = { render: () => <LoadingExample /> };
