import { AgentActivity, type AgentActivityProps } from "../agent-activity/agent-activity";

export type ActivityTimelineProps = {
  /**
   * The run's steps, in order. `id` stays the same while a step's state changes; `state` is `idle` for a step that
   * hasn't started.
   */
  steps: readonly {
    id: string;
    title: string;
    state: Extract<AgentActivityProps["state"], "idle" | "working" | "complete" | "failed">;
    description?: string;
  }[];
  /**
   * The list's name for screen readers, such as "Checkout update steps".
   * @default "Activity timeline"
   */
  label?: string;
};

/**
 * The steps of an agent's run, in order, inside a conversation: each step's mark, title, state and optional detail.
 * Screen readers announce a step when its state changes.
 *
 * Use when:
 * - showing an agent's work as a sequence of upcoming, running, finished or failed steps
 * - keeping the steps and their results in the conversation after the run ends
 *
 * Don't use when:
 * - the list of steps an agent plans to take, ticked off as it works: use Plan
 * - one status line for the agent or a run: use AgentActivity
 * - one tool the agent ran, with its details: use ToolCall
 *
 * @kind layout
 */
export function ActivityTimeline({ steps, label = "Activity timeline" }: ActivityTimelineProps) {
  return (
    <ol aria-label={label} className="grid gap-2">
      {steps.map(({ id, title, state, description }) => (
        <li key={id}>
          <AgentActivity title={title} state={state} description={description} live />
        </li>
      ))}
    </ol>
  );
}
