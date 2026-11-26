"use client";

import { useEffect, useRef } from "react";
import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";

const statusLabels = { approved: "Approved", rejected: "Rejected" } as const;

export type ApprovalCardProps = {
  /** What the agent wants to do, as a question, such as "Publish these changes?" */
  title: string;
  /**
   * A line on what to check first, such as "Review the pull request first."
   * @default undefined
   */
  description?: string;
} & (
  | {
      /** `pending` shows Reject and Approve; `approved` and `rejected` show the decision the app recorded. */
      state: "pending";
      /** Runs when the person presses Approve. */
      onApprove: () => void;
      /** Runs when the person presses Reject. */
      onReject: () => void;
      /**
       * Turns off both buttons while the app records the decision. They keep focus, so it isn't lost.
       * @default false
       */
      busy?: boolean;
    }
  | { state: keyof typeof statusLabels }
);

/**
 * An agent's request for a person's approval, inside the conversation: the request with Reject and Approve, and then
 * the decision the app recorded.
 *
 * Use when:
 * - an agent needs a person to approve an action, such as publishing, before it continues
 * - keeping the approved or rejected decision visible in the conversation afterwards
 *
 * Don't use when:
 * - confirming a destructive action a person started themselves: use ConfirmDialog
 * - the agent needs an answer rather than a yes or no: use QuestionCard
 *
 * @kind layout
 */
export function ApprovalCard(props: ApprovalCardProps) {
  const { title, description, state } = props;
  const card = useRef<HTMLElement>(null);
  const decided = useRef(false);

  // Once the app records the decision, the pressed button is gone; the card takes focus so it isn't dropped.
  useEffect(() => {
    if (state === "pending" || !decided.current) return;
    decided.current = false;
    if (document.activeElement === document.body) card.current?.focus();
  }, [state]);

  return (
    <AgentCard
      ref={card}
      title={title}
      description={description}
      icon={<CheckIcon />}
      status={state === "pending" ? undefined : statusLabels[state]}
    >
      {props.state === "pending" && (
        <div className="flex flex-wrap justify-end gap-2">
          <Button
            type="button"
            size="sm"
            disabled={props.busy}
            focusableWhenDisabled
            onClick={() => {
              decided.current = true;
              props.onReject();
            }}
          >
            Reject
          </Button>
          <Button
            type="button"
            size="sm"
            variant="primary"
            disabled={props.busy}
            focusableWhenDisabled
            onClick={() => {
              decided.current = true;
              props.onApprove();
            }}
          >
            Approve
          </Button>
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
