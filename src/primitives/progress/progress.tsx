"use client";

import { Progress as BaseProgress } from "@base-ui/react/progress";
import { useId, type ReactNode } from "react";
import { cx } from "../../cx";
import { segmentCount, SegmentedBar, segmentFills, type toneClasses } from "../meter/segmented-bar";

/** While the total is unknown, a few segments mid-track light up around one accent segment, as in Figma. */
const pendingFills = Array.from({ length: segmentCount }, (_, index) => [0, 0, 0, 0, 40, 100, 40][index] ?? 0);
const pendingAccent = 5;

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
 * - showing progress through named form stages: use Stepper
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
      <SegmentedBar
        parts={BaseProgress}
        label={label}
        valueText={(formatted) => (percent === null ? pendingLabel : formatted)}
        description={description}
        descriptionId={descriptionId}
        fills={percent === null ? pendingFills : segmentFills(percent)}
        tone={tone}
        pending={percent === null}
        accent={percent === null ? pendingAccent : undefined}
        caption={caption}
      />
    </BaseProgress.Root>
  );
}
