import { CheckIcon, CircleIcon, PauseIcon, StopIcon, XIcon } from "@phosphor-icons/react/ssr";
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
  idle: CircleIcon,
  thinking: CircleIcon,
  working: CircleIcon,
  waiting: CircleIcon,
  paused: PauseIcon,
  stopped: StopIcon,
  complete: CheckIcon,
  failed: XIcon,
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
 * - a run's figures, such as elapsed time or files changed: use RunMetrics
 *
 * @kind layout
 */
export function AgentActivity({ state, title, description, live = false, statusLabel }: AgentActivityProps) {
  // An <output> is a status region (role="status"), as in Message and ComposerSurface.
  const Detail = live ? "output" : "div";
  const Icon = stateIcons[state];
  return (
    <div className="flex min-w-0 items-start gap-2 text-ink">
      <Icon weight="fill" aria-hidden className={cx("mt-1 size-3 shrink-0", stateClasses[state])} />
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
