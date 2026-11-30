import type { Story } from "../../stories";
import { RunMetrics } from "./run-metrics";

const changes = [{ label: "Files changed", value: "3" }, { label: "Estimated cost", value: "$0.42" }];

export const Default: Story = {
  render: () => <RunMetrics state="live" metrics={[{ label: "Elapsed", value: "2m 14s" }, ...changes]} />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <RunMetrics state="live" metrics={[{ label: "Elapsed", value: "2m 14s" }, ...changes]} />
      <RunMetrics state="complete" metrics={[{ label: "Elapsed", value: "4m 32s" }, ...changes]} />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <RunMetrics
      state="complete"
      metrics={[
        { label: "Elapsed", value: "1h 12m 48s" },
        { label: "Files changed in src/app/checkout/components", value: "128" },
        { label: "Estimated cost", value: "$1,284.42" },
      ]}
    />
  ),
  viewport: "mobile",
};
