import type { Story } from "../../stories";
import { AgentActivity } from "./agent-activity";

export const Default: Story = { render: () => <AgentActivity title="Studio Agent" state="working" description="Updating checkout" /> };

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <AgentActivity title="Studio Agent" state="idle" description="Ready for a task" />
      <AgentActivity title="Studio Agent" state="thinking" description="Planning the change" />
      <AgentActivity title="Studio Agent" state="working" description="Updating checkout" />
      <AgentActivity title="Studio Agent" state="waiting" description="Needs your answer" />
      <AgentActivity title="Studio Agent" state="paused" description="Paused by you" />
      <AgentActivity title="Studio Agent" state="stopped" description="Stopped before running checks" />
      <AgentActivity title="Studio Agent" state="complete" description="Checkout updated" />
      <AgentActivity title="Studio Agent" state="failed" description="Checks failed on the payment form" />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <AgentActivity
      title="Studio Agent for greptileai/checkout-experience-redesign"
      state="waiting"
      description="Needs your answer before it changes src/app/checkout/components/OrderSummaryPromoCodeField.tsx"
    />
  ),
  viewport: "mobile",
};
