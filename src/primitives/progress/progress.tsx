"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../cx";

const segmentCount = 14;
/** While the total is unknown, a few segments mid-track light up around one accent segment, as in Figma. */
const pendingFills = [0, 0, 0, 0, 40, 100, 40];
const pendingAccent = 5;

const toneClasses = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
} as const;

export type ProgressProps = {
  /** What's in progress, such as "Preparing workspace". */
  label: string;
  /** Percentage complete, from 0 to 100. Pass null while the total is unknown. */
  value: number | null;
  /**
   * Shown in place of the percentage while `value` is null.
   * @default "Starting…"
   */
  pendingLabel?: string;
  /**
   * A line of detail under the label, such as "About 12 minutes left". Screen readers read it as the bar's
   * description.
   * @default undefined
   */
  description?: string;
  /**
   * The fill's color: `success` while the task runs normally, `warning` when it's slowed or retrying, `danger` when it
   * stopped.
   * @default "success"
   */
  tone?: keyof typeof toneClasses;
  /**
   * A row under the bar, such as a count and a start time, spread to either end.
   * @default undefined
   */
  caption?: ReactNode;
};

/**
 * A segmented bar showing how far one task has got, with its label and percentage.
 *
 * Use when:
 * - displaying a task's measured progress from 0 to 100 percent
 * - showing ongoing work with an unknown total by passing null
 *
 * Don't use when:
 * - waiting on a button's own action, such as Save: use Button
 * - showing how much of a limit is used, such as spend against a budget: use Meter
 *
 * @kind feedback
 */
export function Progress({ label, value, pendingLabel = "Starting…", description, tone = "success", caption }: ProgressProps) {
  const descriptionId = useId();
  const percent = value === null || !Number.isFinite(value) ? null : Math.min(100, Math.max(0, value));

  return (
    <BaseProgress.Root
      value={percent}
      aria-describedby={description ? descriptionId : undefined}
      className={cx("grid w-full max-w-sm", caption ? "gap-2" : "gap-4")}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="grid min-w-0 gap-1">
          <BaseProgress.Label className="text-body break-words text-ink">{label}</BaseProgress.Label>
          {description && (
            <p id={descriptionId} className="text-caption break-words text-ink-muted">
              {description}
            </p>
          )}
        </div>
        <BaseProgress.Value className="text-micro text-ink-muted">
          {(formatted) => (percent === null ? pendingLabel : formatted)}
        </BaseProgress.Value>
      </div>
      <BaseProgress.Track aria-hidden className="flex h-4 gap-1">
        {Array.from({ length: segmentCount }, (_, index) => {
          const fill =
            percent === null ? (pendingFills[index] ?? 0) : Math.min(100, Math.max(0, percent * segmentCount - index * 100));

          return (
            <span key={index} className="relative flex-1 rounded-sm bg-surface-muted">
              <span
                data-empty={fill === 0 ? "" : undefined}
                data-pending={percent === null && fill > 0 ? "" : undefined}
                className={cx(
                  "absolute inset-y-0 start-0 w-(--progress-fill) rounded-sm transition-all ease-standard duration-standard motion-reduce:transition-none data-empty:opacity-0 motion-safe:data-pending:animate-pulse",
                  percent === null && index === pendingAccent ? "bg-accent" : toneClasses[tone],
                )}
                style={{ "--progress-fill": `${fill}%` } as CSSProperties}
              />
            </span>
          );
        })}
      </BaseProgress.Track>
      {caption && <div className="flex flex-wrap justify-between gap-2 text-caption text-ink-muted">{caption}</div>}
    </BaseProgress.Root>
  );
}
