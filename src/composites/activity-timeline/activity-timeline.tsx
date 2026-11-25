import { AgentActivity, type AgentActivityProps } from "../../primitives/agent-activity/agent-activity";

export type ActivityTimelineProps = {
  steps: readonly {
    id: string;
    title: string;
    state: Extract<AgentActivityProps["state"], "idle" | "working" | "complete" | "failed">;
    description?: string;
  }[];
  label?: string;
};

/**
 * A chronological list of steps the agent can surface inside a conversation.
 *
 * Use when:
 * - showing work as a sequence of upcoming, running, completed, or failed steps
 * - keeping the order and results available after the run ends
 *
 * @kind layout
 */
export function ActivityTimeline({ steps, label = "Activity timeline" }: ActivityTimelineProps) {
  return (
    <ol aria-label={label} className="grid gap-2">
      {steps.map(({ id, title, state, description }) => (
        <li key={id}><AgentActivity title={title} state={state} description={description} /></li>
      ))}
    </ol>
  );
}
