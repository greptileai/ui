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
  state: keyof typeof stateLabels;
  title?: string;
  description?: string;
  live?: boolean;
  statusLabel?: string;
};

/**
 * An agent-controlled status with an icon, state label, and optional detail.
 *
 * Use when:
 * - an agent reports what it is doing or why it is waiting inside a conversation
 * - a run or timeline step needs the same status language
 *
 * @kind layout
 */
export function AgentActivity({ state, title, description, live = false, statusLabel }: AgentActivityProps) {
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
