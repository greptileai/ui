import { useState } from "react";
import type { Story } from "../../stories";
import { ApprovalCard } from "./approval-card";

function Pending() {
  const [state, setState] = useState<"pending" | "approved" | "rejected">("pending");
  const title = "Ready to publish these changes?";
  const description = "Review the pull request before publishing.";
  return state === "pending"
    ? <ApprovalCard state={state} title={title} description={description} onApprove={() => setState("approved")} onReject={() => setState("rejected")} />
    : <ApprovalCard state={state} title={title} description={description} />;
}

export const Default: Story = { render: () => <Pending /> };
export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Pending />
      <ApprovalCard state="approved" title="Publish checkout changes?" />
      <ApprovalCard state="rejected" title="Replace the current preview?" />
    </div>
  ),
};
