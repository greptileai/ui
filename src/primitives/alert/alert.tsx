import type { ReactNode } from "react";
import { cx } from "../../cx";
import { IconSlot } from "./icon-slot";

const toneClasses = {
  neutral: "bg-surface-muted text-ink",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

const variantClasses = {
  default: "items-start rounded-lg p-3 text-body",
  compact: "min-h-10 items-center rounded-t-xl px-4 py-2 text-caption",
} as const;

export type RootProps = {
  /**
   * The message's color, which carries its meaning, such as `danger` for a failed save.
   * @default "info"
   */
  tone?: keyof typeof toneClasses;
  /**
   * A compact message sits flush above a composer, with an optional trailing action.
   * @default "default"
   */
  variant?: keyof typeof variantClasses;
  /**
   * An icon before the message, in a 16px slot level with its first line and in the tone's color, such as an info or
   * check mark. It marks the tone, which the message already states, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * Announces the message to screen readers when it appears, for messages that show up after an action ("Import finished",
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
 *
 * Don't use when:
 * - a short confirmation that needn't stay on the page, such as Link copied: use Toast
 * - a one- or two-word status on a row or record, such as Draft or Overdue: use Badge
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 * - an error about one form field's value: use Field
 * - a hint about one control, shown on hover or focus: use Tooltip
 * - a view that's empty or couldn't load, such as a search with no results: use Empty
 * - a message in a conversation with an assistant: use Message
 *
 * @kind feedback
 */
export function Root({ tone = "info", variant = "default", icon, live = false, children }: RootProps) {
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      className={cx("flex gap-2", variantClasses[variant], toneClasses[tone])}
    >
      {icon == null || icon === false ? null : <IconSlot>{icon}</IconSlot>}
      <div
        className={cx(
          "flex min-w-0 flex-1 wrap-break-word",
          variant === "default" ? "flex-col gap-1" : "items-center justify-between gap-2",
        )}
      >
        {children}
      </div>
    </div>
  );
}

export type TitleProps = { children: ReactNode };

export function Title({ children }: TitleProps) {
  return <p className="font-medium">{children}</p>;
}

export type DescriptionProps = { children: ReactNode };

export function Description({ children }: DescriptionProps) {
  return <p className="min-w-0">{children}</p>;
}

export type ActionsProps = {
  /**
   * Use compact actions inside a compact Alert.
   * @default "default"
   */
  variant?: RootProps["variant"];
  children: ReactNode;
};

/** Buttons that act on the message, such as Try again or Restore project. */
export function Actions({ variant = "default", children }: ActionsProps) {
  return (
    <div className={cx("flex gap-2", variant === "compact" ? "ms-auto shrink-0" : "flex-wrap pt-2")}>
      {children}
    </div>
  );
}
