"use client";

import { Menu } from "@base-ui/react/menu";
import { useRef, type ReactNode } from "react";

type Crumb = { href: string; label: string };
export type BreadcrumbProps = {
  ancestors: readonly Crumb[];
  current: string;
  /** A decorative icon beside the first ancestor link. */
  firstIcon?: ReactNode;
  collapse?: boolean;
  label?: string;
};

/**
 * The current page and its ancestors, with an optional menu for intermediate links.
 *
 * Use when:
 * - moving back up a hierarchy such as Studio, Checkout, Task details
 * - collapsing intermediate ancestors in a constrained header
 *
 * @kind layout
 */
export function Breadcrumb({ ancestors, current, firstIcon, collapse = false, label = "Breadcrumb" }: BreadcrumbProps) {
  const container = useRef<HTMLElement>(null);
  const collapsed = collapse && ancestors.length > 1;
  const visible = collapsed ? ancestors.slice(0, 1) : ancestors;

  return (
    <nav ref={container} aria-label={label}>
      <ol className="flex flex-wrap items-center gap-2 text-field-message text-field-muted">
        {visible.map((crumb, index) => (
          <li key={crumb.href} className="flex items-center gap-2">
            <a href={crumb.href} className="inline-flex items-center gap-1 rounded-sm outline-none hover:text-field-ink focus-visible:ring-1 focus-visible:ring-field-focus">
              {index === 0 && firstIcon && (
                <span aria-hidden className="flex size-3 shrink-0 items-center justify-center">{firstIcon}</span>
              )}
              {crumb.label}
            </a>
            <span aria-hidden className="shrink-0 select-none">/</span>
          </li>
        ))}
        {collapsed && (
          <li className="flex items-center gap-2">
            <Menu.Root>
              <Menu.Trigger aria-label="Show ancestor pages" className="rounded-sm outline-none hover:text-field-ink focus-visible:ring-1 focus-visible:ring-field-focus">…</Menu.Trigger>
              <Menu.Portal container={container}>
                <Menu.Positioner side="bottom" align="start">
                  <Menu.Popup className="rounded-lg bg-field-surface p-2 text-field-value text-field-ink shadow-surface-raised outline-none">
                    {ancestors.slice(1).map(crumb => <Menu.LinkItem key={crumb.href} href={crumb.href} className="block rounded-sm p-2 outline-none data-highlighted:underline">{crumb.label}</Menu.LinkItem>)}
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
            <span aria-hidden className="shrink-0 select-none">/</span>
          </li>
        )}
        <li aria-current="page" className="text-field-ink">{current}</li>
      </ol>
    </nav>
  );
}
