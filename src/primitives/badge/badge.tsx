import type { ReactNode } from "react";
import { cx } from "../../cx";

const toneClasses = {
  neutral: "bg-surface-muted text-ink-muted",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

export type BadgeProps = { tone?: keyof typeof toneClasses; children: ReactNode };

/** Keep the label to a word or two. Longer text wraps inside the badge rather than being cut off. */
export function Badge({ tone = "neutral", children }: BadgeProps) {
  return (
    <span className={cx("inline-flex min-h-5 max-w-full items-center rounded-sm px-2 text-caption font-medium", toneClasses[tone])}>
      {children}
    </span>
  );
}
