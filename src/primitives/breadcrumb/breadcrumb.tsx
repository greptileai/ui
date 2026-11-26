"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import * as Menu from "../menu/menu";

export type BreadcrumbProps = {
  /** The pages above the current one, from the top of the hierarchy down. Each is a link. */
  ancestors: readonly {
    /**
     * Where the link goes: a URL the app builds, such as a route path, never text people typed, since a
     * `javascript:` URL would run. It renders a plain `<a href>`, so following it loads the page rather than a
     * client-side route.
     */
    href: string;
    /** The page's name. Long names wrap. */
    label: string;
  }[];
  /** The page people are on. It ends the trail as text, not a link. */
  current: string;
  /**
   * Shows only the first ancestor and puts the rest in a menu behind "…", for a header without room for the whole
   * trail. It has no effect with fewer than two ancestors.
   * @default false
   */
  collapse?: boolean;
  /**
   * Names the navigation for screen readers. Change it when a page has more than one breadcrumb trail.
   * @default "Breadcrumb"
   */
  label?: string;
};

/**
 * The trail of pages above the current one, each a link, ending with the page people are on. It can fold the middle
 * pages into a menu.
 *
 * Use when:
 * - showing where a page sits in a hierarchy and linking back up it, such as Studio, Checkout, Task details
 * - a narrow header that has room for only the first and last pages of the trail
 *
 * Don't use when:
 * - switching between views of the same page or item: use Tabs
 *
 * @kind layout
 */
export function Breadcrumb({ ancestors, current, collapse = false, label = "Breadcrumb" }: BreadcrumbProps) {
  const collapsed = collapse && ancestors.length > 1;
  const visible = collapsed ? ancestors.slice(0, 1) : ancestors;
  const separator = (
    <span aria-hidden="true" className="shrink-0 select-none">
      /
    </span>
  );

  return (
    <nav aria-label={label}>
      <ol className="flex flex-wrap items-center gap-2 text-micro text-ink-muted">
        {visible.map((crumb) => (
          <li key={crumb.href} className="flex min-w-0 items-center gap-2">
            <a
              href={crumb.href}
              className="min-w-0 rounded-sm wrap-break-word no-underline outline-none transition-colors ease-standard duration-standard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
            >
              {crumb.label}
            </a>
            {separator}
          </li>
        ))}
        {collapsed && (
          <li className="flex items-center gap-2">
            <Menu.Root>
              <BaseMenu.Trigger
                aria-label="Show the pages in between"
                className="rounded-sm outline-none transition-colors ease-standard duration-standard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-popup-open:text-ink"
              >
                …
              </BaseMenu.Trigger>
              <Menu.Content>
                {ancestors.slice(1).map((crumb) => (
                  <BaseMenu.LinkItem
                    key={crumb.href}
                    href={crumb.href}
                    closeOnClick
                    className="flex min-h-8 items-center rounded-sm px-2 py-1 text-body wrap-break-word text-ink no-underline outline-none data-highlighted:bg-surface-muted"
                  >
                    {crumb.label}
                  </BaseMenu.LinkItem>
                ))}
              </Menu.Content>
            </Menu.Root>
            {separator}
          </li>
        )}
        <li aria-current="page" className="min-w-0 wrap-break-word text-ink">
          {current}
        </li>
      </ol>
    </nav>
  );
}
