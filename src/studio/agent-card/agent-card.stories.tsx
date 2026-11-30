import type { Story } from "../../stories";
import { Button } from "../../primitives/button/button";
import { AgentCard } from "./agent-card";

export const Default: Story = {
  render: () => <AgentCard title="Updated checkout" description="Three files changed." status="Done" />,
};

export const Media: Story = {
  render: () => (
    <AgentCard
      title="Checkout preview"
      description="Staging"
      media={<CheckoutScreenshot />}
      action={
        <Button type="button" size="sm" variant="primary">
          Open preview
        </Button>
      }
    />
  ),
};

/** A sample screenshot for the story, drawn in the card's ink. An app passes an `<img>` with alt text, or an `<iframe>`. */
function CheckoutScreenshot() {
  return (
    <svg viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round">
      <title>The checkout page: payment fields beside an order summary</title>
      <path d="M0 14h160M12 7h24M12 26h40" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="34" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="50" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="12" y="66" width="64" height="10" rx="2" vectorEffect="non-scaling-stroke" />
      <rect x="88" y="26" width="60" height="50" rx="2" vectorEffect="non-scaling-stroke" />
      <path d="M96 38h44M96 48h44M96 58h28" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
