import type { ReactNode } from "react";

export type SidebarItemProps = {
  href: string;
  label: string;
  icon?: ReactNode;
  current?: boolean;
  unreadCount?: number;
  /** Non-interactive details below the label, such as a PR number, rating, or status. */
  metadata?: ReactNode;
  /** Labeled action controls rendered beside the navigation link. */
  actions?: ReactNode;
};

/**
 * A sidebar link with optional secondary details, unread count, and row actions.
 *
 * Use when:
 * - linking to a workspace destination or item
 * - showing a compact summary of work alongside its name
 *
 * @kind layout
 */
export function SidebarItem({ href, label, icon, current, unreadCount = 0, metadata, actions }: SidebarItemProps) {
  return (
    <div data-current={current ? "" : undefined} className="group/sidebar-item flex min-w-0 items-start rounded-sidebar-item hover:bg-sidebar-active focus-within:bg-sidebar-active data-current:bg-sidebar-active">
      <a
        href={href}
        aria-current={current ? "page" : undefined}
        className="flex min-h-8 min-w-0 flex-1 items-start gap-2 self-stretch rounded-sidebar-item px-sidebar-item py-2 text-field-value text-field-ink no-underline outline-none focus-visible:ring-1 focus-visible:ring-field-focus"
      >
        {icon && <span aria-hidden className="flex h-5 w-4 shrink-0 items-center justify-center">{icon}</span>}
        <span className="grid min-w-0 flex-1 gap-1">
          <span className="break-words">{label}</span>
          {metadata != null && (
            <span className="flex flex-wrap items-center gap-x-2 break-words text-field-message text-field-muted">
              {metadata}
            </span>
          )}
        </span>
        {unreadCount > 0 && (
          <span className="flex h-5 shrink-0 items-center">
            <span className="rounded-sm bg-sidebar-unread px-1 text-field-message text-sidebar-unread-ink">
              {unreadCount}<span className="sr-only"> unread</span>
            </span>
          </span>
        )}
      </a>
      {actions && (
        <div className="flex shrink-0 items-center gap-1 pe-sidebar-item pt-2 opacity-0 group-hover/sidebar-item:opacity-100 group-focus-within/sidebar-item:opacity-100 pointer-coarse:opacity-100">
          {actions}
        </div>
      )}
    </div>
  );
}
