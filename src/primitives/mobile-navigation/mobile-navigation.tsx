import type { ReactNode } from "react";

export type MobileDestination = { href: string; label: string; icon: ReactNode };
export type MobileNavigationProps = { label: string; currentHref?: string; items: readonly MobileDestination[] };

/**
 * A compact raised navigation bar for a few top-level mobile destinations.
 *
 * Use when:
 * - showing persistent, clearly labeled navigation in a compact viewport
 *
 * @kind layout
 */
export function MobileNavigation({ label, currentHref, items }: MobileNavigationProps) {
  return (
    <nav aria-label={label} className="flex w-full max-w-sm flex-wrap justify-between gap-2 rounded-mobile-nav bg-field-surface px-4 py-3 shadow-surface-raised">
      {items.map(({ href, label, icon }) => (
        <a href={href} key={href} aria-current={href === currentHref ? "page" : undefined} data-current={href === currentHref ? "" : undefined} className="inline-flex min-h-10 flex-col items-start justify-center gap-1 rounded-sm text-field-message text-field-muted no-underline outline-none hover:text-field-ink focus-visible:ring-1 focus-visible:ring-field-focus data-current:text-field-ink">
          <span aria-hidden className="flex size-4 items-center justify-center">{icon}</span>
          {label}
        </a>
      ))}
    </nav>
  );
}
