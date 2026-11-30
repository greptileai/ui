"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../cx";

const segmentCount = 14;

const toneClasses = {
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
} as const;

export type MeterProps = {
  /** What's measured, such as "Monthly usage". */
  label: string;
  /** The amount used. A value past `max` fills the bar; say how far over in `description`. */
  value: number;
  /**
   * The limit `value` is measured against, such as a $100 budget.
   * @default 100
   */
  max?: number;
  /**
   * A line of detail under the label, such as "$72 of $100 budget used". Screen readers read it as the meter's
   * description.
   * @default undefined
   */
  description?: string;
  /**
   * The fill's color: `success` while within the limit, `warning` near it, `danger` at or over it.
   * @default "success"
   */
  tone?: keyof typeof toneClasses;
  /**
   * A row under the bar, such as a status and a reset date, spread to either end.
   * @default undefined
   */
  caption?: ReactNode;
};

/**
 * A segmented bar showing how much of a limit is used, with its label and percentage.
 *
 * Use when:
 * - showing usage against a limit, such as spend against a budget, seats or storage
 * - indicating that a measured value is near or over its limit, with `tone`
 *
 * Don't use when:
 * - showing how far a task has got: use Progress
 * - spend against a budget, with its status and reset date: use BudgetMeter
 *
 * @kind feedback
 */
export function Meter({ label, value, max = 100, description, tone = "success", caption }: MeterProps) {
  const descriptionId = useId();
  const amount = Math.min(max, Math.max(0, Number.isFinite(value) ? value : 0));
  const percent = max > 0 ? (amount / max) * 100 : 0;

  return (
    <BaseMeter.Root
      value={amount}
      max={max}
      aria-describedby={description ? descriptionId : undefined}
      className={cx("grid w-full max-w-sm", caption ? "gap-2" : "gap-4")}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="grid min-w-0 gap-1">
          <BaseMeter.Label className="text-body break-words text-ink">{label}</BaseMeter.Label>
          {description && (
            <p id={descriptionId} className="text-caption break-words text-ink-muted">
              {description}
            </p>
          )}
        </div>
        <BaseMeter.Value className="text-micro text-ink-muted" />
      </div>
      <BaseMeter.Track aria-hidden className="flex h-4 gap-1">
        {Array.from({ length: segmentCount }, (_, index) => {
          const fill = Math.min(100, Math.max(0, percent * segmentCount - index * 100));
          return (
            <span key={index} className="relative flex-1 rounded-sm bg-surface-muted">
              <span
                data-empty={fill === 0 ? "" : undefined}
                className={cx(
                  "absolute inset-y-0 start-0 w-(--meter-fill) rounded-sm transition-all ease-standard duration-standard data-empty:opacity-0",
                  toneClasses[tone],
                )}
                style={{ "--meter-fill": `${fill}%` } as CSSProperties}
              />
            </span>
          );
        })}
      </BaseMeter.Track>
      {caption && <div className="flex flex-wrap justify-between gap-2 text-caption text-ink-muted">{caption}</div>}
    </BaseMeter.Root>
  );
}
