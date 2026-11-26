import { cx } from "../../cx";

const stateLabels = {
  idle: "Idle",
  thinking: "Thinking",
  working: "Working",
  waiting: "Waiting",
  paused: "Paused",
  stopped: "Stopped",
  complete: "Complete",
  failed: "Failed",
} as const;

const stateIcons = {
  idle: "circle",
  thinking: "circle",
  working: "circle",
  waiting: "circle",
  paused: "pause",
  stopped: "stop",
  complete: "check",
  failed: "x",
} as const;

/** The mark's color. Only the mark pulses while the agent works, so the text keeps its contrast. */
const stateClasses = {
  idle: "text-ink-muted",
  thinking: "text-info motion-safe:animate-pulse",
  working: "text-info motion-safe:animate-pulse",
  waiting: "text-warning",
  paused: "text-warning",
  stopped: "text-ink-muted",
  complete: "text-success",
  failed: "text-danger",
} as const;

export type AgentActivityProps = {
  /** Where the agent stands. It picks the mark, its color, and the word after the title. */
  state: keyof typeof stateLabels;
  /**
   * Who or what the status is about, such as the agent's name or a step: "Studio Agent", "Run checks".
   * @default undefined
   */
  title?: string;
  /**
   * A line of detail under the title, such as what the agent is doing or what it needs: "Needs your answer".
   * @default undefined
   */
  description?: string;
  /**
   * Announces changes to screen readers: the title, state and detail are read together when the state or detail
   * changes. Turn it on where the app updates the status in place while people read the conversation.
   * @default false
   */
  live?: boolean;
  /**
   * The word after the title, in place of the state's own, such as "Live" or "Running".
   * @default undefined
   */
  statusLabel?: string;
};

/**
 * A line in a conversation saying where an agent or one of its steps stands: a colored mark, the state in a word, and
 * an optional title and line of detail.
 *
 * Use when:
 * - an agent reports what it is doing, or why it is waiting, inside a conversation
 * - a run or a step of a run needs the same status words and marks as the agent
 *
 * Don't use when:
 * - listing the steps of a run in order: use ActivityTimeline
 * - reporting a tool the agent ran, with its details: use ToolCall
 * - a one- or two-word status on a row or record, outside a conversation: use Badge
 *
 * @kind layout
 */
export function AgentActivity({ state, title, description, live = false, statusLabel }: AgentActivityProps) {
  // An <output> is a status region (role="status"), as in Message and ComposerSurface.
  const Detail = live ? "output" : "div";
  return (
    <div className="flex min-w-0 items-start gap-2 text-ink">
      <StateIcon state={state} />
      <Detail className="min-w-0">
        <span className="flex flex-wrap items-baseline gap-x-2">
          {title && <span className="text-body font-medium wrap-anywhere">{title}</span>}
          <span className="text-caption text-ink-muted">{statusLabel ?? stateLabels[state]}</span>
        </span>
        {description && <span className="block text-body text-ink-muted wrap-anywhere">{description}</span>}
      </Detail>
    </div>
  );
}

function StateIcon({ state }: { state: AgentActivityProps["state"] }) {
  const icon = stateIcons[state];
  return (
    <svg aria-hidden viewBox="0 0 256 256" fill="currentColor" fillRule="evenodd" className={cx("mt-1 size-3 shrink-0", stateClasses[state])}>
      {icon === "circle" && <circle cx="128" cy="128" r="96" />}
      {icon === "pause" && (
        <>
          <rect x="40" y="32" width="72" height="192" rx="16" />
          <rect x="144" y="32" width="72" height="192" rx="16" />
        </>
      )}
      {icon === "stop" && <rect x="40" y="40" width="176" height="176" rx="16" />}
      {icon === "check" && (
        <path d="M208 32H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Zm-26.34 61.66-64 64a8 8 0 0 1-11.32 0l-32-32a8 8 0 0 1 11.32-11.32L112 140.69l58.34-58.35a8 8 0 0 1 11.32 11.32Z" />
      )}
      {icon === "x" && (
        <path d="M208 32H48a16 16 0 0 0-16 16v160a16 16 0 0 0 16 16h160a16 16 0 0 0 16-16V48a16 16 0 0 0-16-16Zm-26.34 138.34a8 8 0 0 1-11.32 11.32L128 139.31l-42.34 42.35a8 8 0 0 1-11.32-11.32L116.69 128 74.34 85.66a8 8 0 0 1 11.32-11.32L128 116.69l42.34-42.35a8 8 0 0 1 11.32 11.32L139.31 128Z" />
      )}
    </svg>
  );
}
