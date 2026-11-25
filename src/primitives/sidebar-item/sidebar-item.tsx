import type { ReactNode } from "react";

export type SidebarItemProps = {
  href: string;
  label: string;
  icon?: ReactNode;
  current?: boolean;
  unreadCount?: number;
};

/**
 * A navigation link in a sidebar, with an optional unread count.
 *
 * Use when:
 * - linking to a top-level workspace destination
 * - marking the current page or showing how many items are unread
 *
 * @kind layout
 */
export function SidebarItem({ href, label, icon, current, unreadCount = 0 }: SidebarItemProps) {
  return (
    <a href={href} aria-current={current ? "page" : undefined} data-current={current ? "" : undefined} className="flex min-h-8 min-w-0 items-center gap-2 rounded-sidebar-item px-sidebar-item py-2 text-field-value text-field-ink no-underline outline-none hover:bg-sidebar-active focus-visible:ring-1 focus-visible:ring-field-focus data-current:bg-sidebar-active">
      {icon && <span aria-hidden className="flex size-4 shrink-0 items-center justify-center">{icon}</span>}
      <span className="min-w-0 flex-1 break-words">{label}</span>
      {unreadCount > 0 && (
        <span className="rounded-sm bg-sidebar-unread px-1 text-field-message text-sidebar-unread-ink">
          {unreadCount}<span className="sr-only"> unread</span>
        </span>
      )}
    </a>
  );
}
