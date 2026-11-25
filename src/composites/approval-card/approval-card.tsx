"use client";

import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";

export type ApprovalCardProps = {
  title: string;
  description?: string;
} & (
  | { state: "pending"; onApprove: () => void; onReject: () => void; busy?: boolean }
  | { state: "approved" | "rejected" }
);

/**
 * An inline approval request that the agent can surface in its own chat.
 *
 * Use when:
 * - an agent needs a person's decision before continuing and the app owns the approval state
 * - keeping the approved or rejected decision visible in the conversation
 *
 * @kind layout
 */
export function ApprovalCard(props: ApprovalCardProps) {
  const { title, description, state } = props;
  return (
    <AgentCard
      title={title}
      description={description}
      icon={<CheckIcon />}
      status={state === "pending" ? undefined : (
        <Badge tone={state === "approved" ? "success" : "danger"}>
          {state === "approved" ? "Approved" : "Rejected"}
        </Badge>
      )}
    >
      {props.state === "pending" && (
        <div className="flex flex-wrap justify-end gap-2">
          <Button type="button" size="sm" disabled={props.busy} onClick={props.onReject}>Reject</Button>
          <Button type="button" size="sm" variant="primary" disabled={props.busy} onClick={props.onApprove}>Approve</Button>
        </div>
      )}
    </AgentCard>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="m3 8.5 3.5 3.5 6.5-8" />
    </svg>
  );
}
