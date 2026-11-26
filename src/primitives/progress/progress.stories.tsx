import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Progress, type ProgressProps } from "./progress";

function Advancing() {
  const [value, setValue] = useState(64);
  return (
    <div className="grid justify-items-start gap-2">
      <Progress label="Preparing workspace" value={value} />
      <Button size="compact" onClick={() => setValue((current) => (current === 100 ? 0 : Math.min(100, current + 18)))}>
        {value === 100 ? "Reset progress" : "Advance progress"}
      </Button>
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <div className="grid gap-6">
      <Advancing />
      <Progress label="Preparing workspace" value={null} />
      <Progress label="Indexing repository" value={null} pendingLabel="Queued" />
      <Progress label="Workspace ready" value={100} />
    </div>
  ),
};

function Usage({ spent, tone, status }: { spent: number; tone?: ProgressProps["tone"]; status: string }) {
  return (
    <Progress
      label="Monthly usage"
      value={spent}
      tone={tone}
      description={`$${spent} of $100 budget used`}
      caption={
        <>
          <span>{status}</span>
          <span>Resets Dec 1</span>
        </>
      }
    />
  );
}

export const Tones: Story = {
  render: () => (
    <div className="grid gap-6">
      <Usage spent={72} status="Within budget" />
      <Usage spent={90} tone="warning" status="Approaching limit" />
      <Usage spent={118} tone="danger" status="Limit reached" />
    </div>
  ),
};

export const LongMessage: Story = {
  render: () => (
    <div className="grid max-w-3xs gap-6">
      <Progress
        label="Reindexing every repository in the organization after the default branch changed"
        value={38}
        description="About 12 minutes left; reviews on these repositories wait until it finishes"
        caption={
          <>
            <span>14 of 37 repositories</span>
            <span>Started 9:41</span>
          </>
        }
      />
      <Progress label="Preparing workspace" value={null} pendingLabel="Waiting for a free runner in this region" />
    </div>
  ),
};
