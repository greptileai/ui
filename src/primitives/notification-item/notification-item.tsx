import { cx } from "../../cx";

export type NotificationItemProps = {
  href: string;
  title: string;
  detail: string;
  unread?: boolean;
};

/**
 * A link to a notification with a status label, title and supporting detail.
 *
 * Use when:
 * - listing updates that open a task, file, or other destination
 * - distinguishing unread updates from read ones
 *
 * @kind layout
 */
export function NotificationItem({ href, title, detail, unread = false }: NotificationItemProps) {
  return (
    <a href={href} className="flex min-w-0 flex-col items-start gap-1 rounded-sm no-underline outline-none focus-visible:ring-1 focus-visible:ring-field-focus">
      <span className={cx("inline-flex items-center gap-1 text-field-message", unread ? "text-notification-unread" : "text-notification-read")}>
        <span aria-hidden className="size-notification-dot shrink-0 rounded-full bg-current" />
        {unread ? "Unread" : "Read"}
      </span>
      <span className={unread ? "break-words text-field-value text-field-ink" : "break-words text-field-value text-field-muted"}>{title}</span>
      <span className="break-words text-field-message text-field-muted">{detail}</span>
    </a>
  );
}
