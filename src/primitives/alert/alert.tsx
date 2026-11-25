import type { ReactNode } from "react";
import { cx } from "../../cx";

const toneClasses = {
  neutral: "bg-surface-muted text-ink",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

export type RootProps = {
  /**
   * The message's color, which carries its meaning, such as `danger` for a failed save.
   * @default "info"
   */
  tone?: keyof typeof toneClasses;
  /**
   * Announces the message to screen readers when it appears, for messages that show up after an action ("Link copied",
   * "Couldn't save changes"). Leave it off for messages that are there when the page loads.
   * @default false
   */
  live?: boolean;
  children: ReactNode;
};

/**
 * An inline message that stays on the page until the condition behind it changes, such as a read-only project or a failed save.
 *
 * Use when:
 * - the page or item is in a state people need to know about, such as paused or read-only
 * - an action on the page failed and people can retry or fix it
 * - the result of an action people should see, such as a finished import; remove the Alert when it no longer applies
 * - a short confirmation after an action, such as Link copied: use `live` so screen readers announce it, and remove it after a few seconds
 *
 * Don't use when:
 * - a one- or two-word status on a row or record, such as Draft or Overdue: use Badge
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 * - an error about one form field's value: use Field
 * - a hint about one control, shown on hover or focus: use Tooltip
 *
 * @kind feedback
 */
export function Root({ tone = "info", live = false, children }: RootProps) {
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      className={cx("flex flex-col gap-1 rounded-lg p-4 text-body", toneClasses[tone])}
    >
      {children}
    </div>
  );
}

export type TitleProps = { children: ReactNode };

export function Title({ children }: TitleProps) {
  return <p className="font-semibold">{children}</p>;
}

export type DescriptionProps = { children: ReactNode };

export function Description({ children }: DescriptionProps) {
  return <p className="text-ink">{children}</p>;
}

export type ActionsProps = { children: ReactNode };

/** Buttons that act on the message, such as Try again or Restore project. */
export function Actions({ children }: ActionsProps) {
  return <div className="flex flex-wrap gap-2 pt-2">{children}</div>;
}
