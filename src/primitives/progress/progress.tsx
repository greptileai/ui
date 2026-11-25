"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import type { CSSProperties } from "react";

const segmentCount = 14;
const pendingAccent = 5;
const pendingFills = [0, 0, 0, 0, 40, 100, 40];

export type ProgressProps = {
  label: string;
  /** Percentage complete. Pass null when the total is unknown. */
  value: number | null;
  pendingLabel?: string;
};

/**
 * A segmented indicator for the completion of one task.
 *
 * Use when:
 * - displaying a task's measured progress from 0 to 100 percent
 * - showing ongoing work with an unknown total by passing null
 * Don't use when:
 * - content is loading in a known layout: use Skeleton
 *
 * @kind layout
 */
export function Progress({ label, value, pendingLabel = "Starting…" }: ProgressProps) {
  const percent = value === null || !Number.isFinite(value) ? null : Math.min(100, Math.max(0, value));

  return (
    <BaseProgress.Root value={percent} className="grid w-full max-w-progress gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <BaseProgress.Label className="text-field-value text-field-ink">{label}</BaseProgress.Label>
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
                className={`progress-segment-fill transition-all ease-standard duration-standard data-empty:opacity-0 motion-safe:data-pending:animate-pulse ${percent === null && index === pendingAccent ? "bg-accent-subtle" : ""}`}
                style={{ "--progress-fill": `${fill}%` } as CSSProperties}
              />
            </span>
          );
        })}
      </BaseProgress.Track>
    </BaseProgress.Root>
  );
}
