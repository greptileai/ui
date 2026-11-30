"use client";

import { cx } from "../../cx";
import { useLinkComponent } from "../../link";

export type NotificationItemProps = {
  /** Where the notification leads, such as the task or file it's about. */
  href: string;
  /** What happened, in a short sentence. Long titles wrap. */
  title: string;
  /** Who or what it's from and when, such as "Studio Agent · 2 minutes ago". */
  detail: string;
  /**
   * Marks a notification people haven't opened yet: an Unread label in the info color and a title in full ink.
   * @default false
   */
  unread?: boolean;
};

/**
 * A link to a notification with a status label, title and supporting detail.
 *
 * Use when:
 * - listing updates that open a task, file, or other destination
 * - distinguishing unread updates from read ones
 *
 * Don't use when:
 * - a message about the page itself that stays until its condition changes, such as a failed save: use Alert
 * - a one- or two-word status on a row or record, such as Draft or Overdue: use Badge
 *
 * @kind layout
 */
export function NotificationItem({ href, title, detail, unread = false }: NotificationItemProps) {
  const Link = useLinkComponent();
  return (
    <Link
      href={href}
      className="flex min-w-0 flex-col items-start gap-1 rounded-sm px-2 py-1 no-underline outline-none transition-colors ease-standard duration-standard hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
    >
      <span className={cx("inline-flex items-center gap-1 text-micro", unread ? "text-info" : "text-ink-muted")}>
        <span aria-hidden className="size-1 shrink-0 rounded-full bg-current" />
        {unread ? "Unread" : "Read"}
      </span>
      <span className={cx("break-words text-body", unread ? "text-ink" : "text-ink-muted")}>{title}</span>
      <span className="break-words text-micro text-ink-muted">{detail}</span>
    </Link>
  );
}
