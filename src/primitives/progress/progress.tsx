"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../cx";

const segmentCount = 14;
const pendingAccent = 5;
const pendingFills = [0, 0, 0, 0, 40, 100, 40];

const toneClasses = {
  success: "bg-progress-fill",
  warning: "bg-progress-fill-warning",
  danger: "bg-progress-fill-danger",
} as const;

export type ProgressProps = {
  label: string;
  /** Percentage complete. Pass null when the total is unknown. */
  value: number | null;
  pendingLabel?: string;
  description?: string;
  tone?: keyof typeof toneClasses;
  caption?: ReactNode;
};

/**
 * A segmented indicator for the completion of one task.
 *
 * Use when:
 * - displaying a task's measured progress from 0 to 100 percent
 * - showing ongoing work with an unknown total by passing null
 * - indicating that a measured value is near or over its limit
 * Don't use when:
 * - content is loading in a known layout: use Skeleton
 *
 * @kind layout
 */
export function Progress({ label, value, pendingLabel = "Starting…", description, tone = "success", caption }: ProgressProps) {
  const descriptionId = useId();
  const percent = value === null || !Number.isFinite(value) ? null : Math.min(100, Math.max(0, value));

  return (
    <BaseProgress.Root value={percent} aria-describedby={description ? descriptionId : undefined} className={cx("grid w-full max-w-progress", caption ? "gap-2" : "gap-4")}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="grid min-w-0 gap-1">
          <BaseProgress.Label className="break-words text-field-value text-field-ink">{label}</BaseProgress.Label>
          {description && <p id={descriptionId} className="break-words text-caption text-field-muted">{description}</p>}
        </div>
        <BaseProgress.Value className="text-field-message text-field-muted">
          {(formatted) => percent === null ? pendingLabel : formatted}
        </BaseProgress.Value>
      </div>
      <BaseProgress.Track aria-hidden className="progress-track h-4">
        {Array.from({ length: segmentCount }, (_, index) => {
          const fill = percent === null
            ? (pendingFills[index] ?? 0)
            : Math.min(100, Math.max(0, percent * segmentCount - index * 100));

          return (
            <span className="relative rounded-progress-segment bg-surface-inset" key={index}>
              <span
                data-empty={fill === 0 ? "" : undefined}
                data-pending={percent === null && fill > 0 ? "" : undefined}
                className={`progress-segment-fill transition-all ease-standard duration-standard data-empty:opacity-0 motion-safe:data-pending:animate-pulse ${percent === null && index === pendingAccent ? "bg-accent-subtle" : toneClasses[tone]}`}
                style={{ "--progress-fill": `${fill}%` } as CSSProperties}
              />
            </span>
          );
        })}
      </BaseProgress.Track>
      {caption && <div className="flex flex-wrap justify-between gap-2 text-caption text-field-muted">{caption}</div>}
    </BaseProgress.Root>
  );
}
