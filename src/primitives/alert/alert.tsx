import type { ReactNode } from "react";

export type AlertTone = "neutral" | "info" | "success" | "warning" | "danger";

export type RootProps = {
  /**
   * The message's color, which carries its meaning, such as `danger` for a failed save.
   * @default "info"
   */
  tone?: AlertTone;
  /** Optional decorative icon shown beside the message. */
  icon?: ReactNode;
  /** Optional end-aligned actions for a compact banner. They wrap below the message when needed. */
  actions?: ReactNode;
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
 * - a short confirmation after an action, such as Link copied: use `live` to announce an inline update
 *
 * Don't use when:
 * - a one- or two-word status on a row or record, such as Draft or Overdue: use Badge
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 * - an error about one form field's value: use Field
 * - a hint about one control, shown on hover or focus: use Tooltip
 *
 * @kind feedback
 */
export function Root({ tone = "info", live = false, icon, actions, children }: RootProps) {
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      data-feedback-tone={tone}
      className="feedback-tone flex flex-wrap items-center justify-between gap-2 rounded-feedback-message p-3 text-field-value"
    >
      <div className="flex min-w-0 flex-auto items-start gap-2">
        {icon && <span aria-hidden className="flex h-5 w-4 shrink-0 items-center justify-center">{icon}</span>}
        <div className="grid min-w-0 flex-1 gap-1 break-words">{children}</div>
      </div>
      {actions && <div className="flex max-w-full flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export type TitleProps = { children: ReactNode };

export function Title({ children }: TitleProps) {
  return <p className="break-words font-medium">{children}</p>;
}

export type DescriptionProps = { children: ReactNode };

export function Description({ children }: DescriptionProps) {
  return <p className="break-words">{children}</p>;
}

export type ActionsProps = { children: ReactNode };

/** Buttons that act on the message, such as Try again or Restore project. */
export function Actions({ children }: ActionsProps) {
  return <div className="flex flex-wrap gap-2 pt-2">{children}</div>;
}
