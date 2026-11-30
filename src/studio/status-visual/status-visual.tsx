import type { CSSProperties } from "react";
import { cx } from "../../cx";

const cellClasses = {
  neutral: "bg-line",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  accent: "bg-accent",
} as const;

/** A cell's, dot's or bar's color. */
export type StatusTone = keyof typeof cellClasses;

export type StatusVisualProps =
  | {
      kind: "pixels";
      /** Up to 27 cells in a 9 by 3 grid, filled in order, such as context used against its limit. */
      cells: readonly StatusTone[];
    }
  | {
      kind: "steps";
      /** Up to 6 dots on a line, one per stage, such as a deploy's steps. */
      steps: readonly StatusTone[];
    }
  | {
      kind: "bars";
      /** Up to 9 bars, each a value from 0 to 1, such as recent build times. A bar's tone defaults to `neutral`. */
      bars: readonly { value: number; tone?: StatusTone }[];
    };

/**
 * A small picture of an agent's status, 64px wide, for a Toast's `data.visual`: pixels for an amount against a limit,
 * steps for a run's stages, bars for recent values. Screen readers skip it, so the toast's title and description must
 * say the same thing in words.
 *
 * Use when:
 * - a toast reports an agent's status, such as tests passed, a failed deploy or context almost full
 *
 * Don't use when:
 * - a status that stays on the page until the condition behind it changes: use Alert
 * - a one- or two-word status on a row or record: use Badge
 *
 * @kind feedback
 */
export function StatusVisual(props: StatusVisualProps) {
  if (props.kind === "pixels") {
    return (
      <span aria-hidden="true" className="grid w-16 shrink-0 grid-cols-9">
        {props.cells.slice(0, 27).map((tone, index) => (
          // A 1px border in the card's color leaves a 2px gutter between cells, finer than the 4px spacing scale allows.
          <span key={index} className={cx("aspect-square border border-surface", cellClasses[tone])} />
        ))}
      </span>
    );
  }
  if (props.kind === "steps") {
    return (
      <span aria-hidden="true" className="relative flex h-6 w-16 shrink-0 items-center justify-between gap-1">
        <span className="absolute inset-x-0 h-px bg-line" />
        {props.steps.slice(0, 6).map((tone, index) => (
          <span key={index} className={cx("relative size-2 shrink-0 rounded-full", cellClasses[tone])} />
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="flex h-6 w-16 shrink-0 items-end gap-1">
      {props.bars.slice(0, 9).map(({ value, tone = "neutral" }, index) => (
        <span
          key={index}
          className={cx("h-(--toast-bar) flex-1", cellClasses[tone])}
          style={{ "--toast-bar": `${Number.isFinite(value) ? Math.max(0, Math.min(1, value)) * 100 : 0}%` } as CSSProperties}
        />
      ))}
    </span>
  );
}
