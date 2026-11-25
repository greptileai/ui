import type { CSSProperties } from "react";
import { cx } from "../../cx";

const toneClasses = {
  neutral: "bg-toast-status-neutral",
  success: "bg-toast-status-success",
  warning: "bg-toast-status-warning",
  danger: "bg-toast-status-danger",
  accent: "bg-toast-status-accent",
} as const;

type Tone = keyof typeof toneClasses;

export type ToastStatusVisual =
  | { kind: "pixels"; cells: readonly Tone[] }
  | { kind: "steps"; steps: readonly Tone[] }
  | { kind: "bars"; bars: readonly { value: number; tone?: Tone }[] };

export function StatusVisual({ visual }: { visual: ToastStatusVisual }) {
  if (visual.kind === "pixels") {
    return (
      <span aria-hidden data-toast-status-visual="pixels" className="grid w-16 shrink-0 grid-cols-9 gap-toast-status">
        {visual.cells.slice(0, 27).map((tone, index) => (
          <span key={index} className={cx("aspect-square rounded-toast-status-pixel", toneClasses[tone])} />
        ))}
      </span>
    );
  }
  if (visual.kind === "steps") {
    return (
      <span aria-hidden data-toast-status-visual="steps" className="relative flex h-6 w-16 shrink-0 items-center justify-between gap-toast-status">
        <span className="absolute inset-x-0 h-px bg-toast-status-neutral" />
        {visual.steps.slice(0, 6).map((tone, index) => (
          <span key={index} className={cx("relative size-2 shrink-0 rounded-full", toneClasses[tone])} />
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden data-toast-status-visual="bars" className="flex h-6 w-16 shrink-0 items-end gap-toast-status">
      {visual.bars.slice(0, 9).map(({ value, tone = "neutral" }, index) => (
        <span
          key={index}
          className={cx("toast-status-bar flex-1 rounded-toast-status-pixel", toneClasses[tone])}
          style={{ "--toast-status-value": Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0 } as CSSProperties}
        />
      ))}
    </span>
  );
}
