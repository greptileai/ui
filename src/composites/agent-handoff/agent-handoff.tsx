import type { ReactNode } from "react";
import { AgentCard } from "../../primitives/agent-card/agent-card";

const statusLabels = { delegated: "Delegated", parallel: "In parallel", complete: "Complete" } as const;

export type AgentHandoffProps = {
  /** `delegated` when another agent took the work, `parallel` while agents share it, `complete` when it's done. */
  state: keyof typeof statusLabels;
  /** Who took the work, in a short line, such as "Handed to Review Agent" */
  title: string;
  /**
   * A line of detail under the title, such as what the other agent is doing.
   * @default undefined
   */
  description?: string;
  /**
   * A 16px icon before the title, in place of the two arrows, such as the app's own mark for the other agent. It's
   * decorative, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
};

/**
 * A record in the conversation of work an agent handed to another agent, or shares with agents working in parallel,
 * and where that work stands.
 *
 * Use when:
 * - an agent hands work to another agent, and the conversation should keep a record of it
 * - agents work in parallel, or the agent that took the work finished it
 *
 * Don't use when:
 * - reporting a tool the agent ran itself: use ToolCall
 *
 * @kind layout
 */
export function AgentHandoff({ state, title, description, icon }: AgentHandoffProps) {
  return <AgentCard title={title} description={description} status={statusLabels[state]} icon={icon ?? <HandoffIcon />} />;
}

function HandoffIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M2.5 5.5h11m-3-3 3 3-3 3M13.5 10.5h-11m3-3-3 3 3 3" />
    </svg>
  );
}
