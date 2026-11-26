import type { Story } from "../../stories";
import { ToolCall } from "./tool-call";

export const Default: Story = {
  render: () => <ToolCall state="complete" title="4 actions" details="Read checkout, edit the form, add a summary, run checks." />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <ToolCall state="running" title="Updating the payment form…" />
      <ToolCall state="complete" title="4 actions" details="Read checkout, edit the form, add a summary, run checks." />
      <ToolCall state="failed" title="The file changed." description="Refresh the file before retrying." />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <ToolCall
      state="failed"
      title="Couldn't update src/app/checkout/components/OrderSummaryPromoCodeField.tsx"
      description="The file changed after the agent read it. Refresh the file before retrying."
      details="Read src/app/checkout/components/OrderSummaryPromoCodeField.tsx, then tried to replace the promo code field's validation."
    />
  ),
  viewport: "mobile",
};
