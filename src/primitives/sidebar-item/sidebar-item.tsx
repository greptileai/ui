"use client";

import type { ReactNode } from "react";
import { useLinkComponent } from "../../link";

export type SidebarItemProps = {
  /**
   * Where the link goes. It renders with the app's link component, registered with `LinkProvider`, so the app's router
   * handles the click.
   */
  href: string;
  /** The destination's name. Long names wrap. */
  label: string;
  /**
   * An icon before the label, in a 16px slot, such as a Phosphor icon at `size-4` and `weight="bold"`. It's decorative,
   * so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * Marks the link as the page people are on: the row is filled, the label turns from muted to full ink, and the link
   * carries `aria-current="page"`.
   * @default false
   */
  current?: boolean;
  /**
   * New items at the destination, shown as a count after the label and read as "3 unread". Hidden at 0.
   * @default 0
   */
  unreadCount?: number;
  /**
   * Short details under the label, such as a pull request's number, review score and status. Text only: it sits inside
   * the link, so it can't hold links or buttons.
   * @default undefined
   */
  metadata?: ReactNode;
  /**
   * The row's own actions, such as Add or Remove: `Button variant="ghost" size="icon"` with an `aria-label`, or a Menu
   * trigger. They sit beside the link, not inside it, and show while the row is hovered or holds focus, and always on
   * touch screens.
   * @default undefined
   */
  actions?: ReactNode;
};

/**
 * A link in an app's sidebar navigation, with an optional icon, details under the label, an unread count and row
 * actions. The current page's link is filled. Put the items in a `<nav>` with an `aria-label`.
 *
 * Use when:
 * - linking to a section of the app from its sidebar, such as Tasks, Projects, or Settings
 * - listing items people open from the sidebar, such as pull requests, with a short summary under each name
 *
 * Don't use when:
 * - switching between views of the same page or item: use Tabs
 * - running an action, such as New project: use Button
 * - a list of actions that opens from a button: use Menu
 *
 * @kind layout
 */
export function SidebarItem({ href, label, icon, current = false, unreadCount = 0, metadata, actions }: SidebarItemProps) {
  const Link = useLinkComponent();
  return (
    <div
      data-current={current ? "" : undefined}
      className="group/sidebar-item flex min-w-0 items-start rounded-lg transition-colors ease-standard duration-standard hover:bg-surface-muted focus-within:bg-surface-muted data-current:bg-surface-muted"
    >
      <Link
        href={href}
        aria-current={current ? "page" : undefined}
        className="flex min-h-8 min-w-0 flex-1 items-start gap-2 self-stretch rounded-lg px-3 py-2 text-body text-ink-muted no-underline outline-none transition-colors ease-standard duration-standard group-hover/sidebar-item:text-ink group-data-current/sidebar-item:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      >
        {icon == null || icon === false ? null : (
          <span aria-hidden="true" className="flex h-5 w-4 shrink-0 items-center justify-center">
            {icon}
          </span>
        )}
        <span className="grid min-w-0 flex-1 gap-1">
          <span className="wrap-break-word">{label}</span>
          {metadata == null || metadata === false ? null : (
            <span className="flex flex-wrap items-center gap-x-2 wrap-break-word text-micro text-ink-muted">{metadata}</span>
          )}
        </span>
        {unreadCount > 0 && (
          <span className="flex h-5 shrink-0 items-center">
            <span className="rounded-sm bg-info-subtle px-1 text-micro text-info">
              {unreadCount}
              <span className="sr-only"> unread</span>
            </span>
          </span>
        )}
      </Link>
      {actions == null || actions === false ? null : (
        <div className="shrink-0 pe-3 pt-2 opacity-0 transition-opacity ease-standard duration-standard group-hover/sidebar-item:opacity-100 group-focus-within/sidebar-item:opacity-100 pointer-coarse:opacity-100">
          <div className="flex h-5 items-center gap-1">{actions}</div>
        </div>
      )}
    </div>
  );
}
