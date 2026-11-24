import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { Styling } from "../../part";

const toneClasses = {
  neutral: "bg-surface-muted text-ink-muted",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

export type BadgeProps = { tone?: keyof typeof toneClasses; children: ReactNode } & Styling;

/** Keep the label to a word or two. Longer text wraps inside the badge rather than being cut off. */
export function Badge({ tone = "neutral", className, children }: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex min-h-5 max-w-full items-center rounded-sm px-2 text-sm font-medium",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
