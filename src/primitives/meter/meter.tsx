"use client";

import { Meter as BaseMeter } from "@base-ui/react/meter";
import { useId, type ReactNode } from "react";
import { cx } from "../../cx";
import { SegmentedBar, segmentFills, type toneClasses } from "./segmented-bar";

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
      <SegmentedBar
        parts={BaseMeter}
        label={label}
        description={description}
        descriptionId={descriptionId}
        fills={segmentFills(percent)}
        tone={tone}
        caption={caption}
      />
    </BaseMeter.Root>
  );
}
