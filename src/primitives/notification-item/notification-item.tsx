export type NotificationItemProps = {
  href: string;
  title: string;
  detail: string;
  unread?: boolean;
};

/**
 * A link to a notification with a status dot, title and supporting detail.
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
      {unread
        ? <span className="size-notification-dot rounded-full bg-notification-unread"><span className="sr-only">Unread</span></span>
        : <span aria-hidden className="size-notification-dot rounded-full bg-notification-read" />}
      <span className={unread ? "break-words text-field-value text-field-ink" : "break-words text-field-value text-field-muted"}>{title}</span>
      <span className="break-words text-field-message text-field-muted">{detail}</span>
    </a>
  );
}
