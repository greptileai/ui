import type { ReactNode } from "react";

export type KbdProps = {
  /** The key or shortcut combination, such as "⌘K" or "Esc". */
  children: ReactNode;
};

/**
 * A keyboard shortcut or keycap shown beside a command, menu item, or hint.
 *
 * Use when:
 * - displaying a keyboard shortcut next to a command in a list, menu, or settings row
 * - showing a single key hint, such as Esc or Enter
 *
 * Don't use when:
 * - a status or category label on a row or item: use Badge
 * - a shortcut hint that should appear only on hover or focus: use Tooltip
 *
 * @kind layout
 */
export function Kbd({ children }: KbdProps) {
  return (
    <kbd className="inline-flex items-center rounded-md border border-line bg-surface-muted px-2 py-1 font-mono text-caption text-ink-muted">
      {children}
    </kbd>
  );
}
