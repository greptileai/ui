import { useState } from "react";
import type { Story } from "../../stories";
import { ApprovalCard, type ApprovalCardProps } from "./approval-card";

function Example({ title, description }: { title: string; description?: string }) {
  const [state, setState] = useState<ApprovalCardProps["state"]>("pending");
  return state === "pending" ? (
    <ApprovalCard
      state={state}
      title={title}
      description={description}
      onApprove={() => setState("approved")}
      onReject={() => setState("rejected")}
    />
  ) : (
    // The same element, so the pressed button stays mounted and keeps focus.
    <ApprovalCard state={state} title={title} description={description} />
  );
}

export const Default: Story = {
  render: () => <Example title="Ready to publish these changes?" description="Review the pull request before publishing." />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <ApprovalCard state="pending" title="Ready to publish these changes?" onApprove={() => {}} onReject={() => {}} />
      <ApprovalCard state="pending" title="Ready to publish these changes?" busy onApprove={() => {}} onReject={() => {}} />
      <ApprovalCard state="approved" title="Publish checkout changes?" description="Review the pull request before publishing." />
      <ApprovalCard state="rejected" title="Replace the current preview?" />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Example
      title="Publish the checkout, order summary, and payment confirmation changes to the production workspace?"
      description="Review src/app/checkout/components/OrderSummaryPromoCodeField.tsx before publishing."
    />
  ),
  viewport: "mobile",
};
