import { useState } from "react";
import type { Story } from "../../stories";
import { Progress } from "./progress";

function Examples({ interactive = false }: { interactive?: boolean }) {
  const [value, setValue] = useState(64);
  return (
    <div className="grid gap-6">
      <div className="grid justify-items-start gap-2">
        <Progress label="Preparing workspace" value={value} />
        {interactive && (
          <button
            type="button"
            className="min-h-control-compact rounded-md border border-field-line bg-field-surface px-2 text-control-compact text-field-ink"
            onClick={() => setValue(current => current === 100 ? 0 : Math.min(100, current + 18))}
          >
            {value === 100 ? "Reset progress" : "Advance progress"}
          </button>
        )}
      </div>
      <Progress label="Preparing workspace" value={null} />
      <Progress label="Workspace ready" value={100} />
    </div>
  );
}

export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="rounded-lg p-4 scheme-light">
        <h2 className="mb-4 text-caption text-field-muted">Light</h2>
        <Examples interactive />
      </section>
      <section data-field-preview="Dark" className="rounded-lg p-4 scheme-dark">
        <h2 className="mb-4 text-caption text-field-muted">Dark</h2>
        <Examples interactive />
      </section>
    </div>
  ),
};

export const Limits: Story = {
  render: () => (
    <div className="grid gap-4">
      <Progress label="Within budget" value={72} />
      <Progress label="Approaching limit" value={90} tone="warning" />
      <Progress label="Limit reached" value={100} tone="danger" />
    </div>
  ),
};
