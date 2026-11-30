import type { Story } from "../../stories";
import { Meter, type MeterProps } from "./meter";

function Usage({ spent, tone, status }: { spent: number; tone?: MeterProps["tone"]; status: string }) {
  return (
    <Meter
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
      <Meter
        label="Storage used by build artifacts across every repository in the organization"
        value={412}
        max={500}
        tone="warning"
        description="412 GB of 500 GB. When the limit is reached, artifacts older than 30 days go first."
        caption={
          <>
            <span>88 GB left</span>
            <span>Plan limit</span>
          </>
        }
      />
    </div>
  ),
};
