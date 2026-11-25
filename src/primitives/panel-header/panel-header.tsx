import type { ReactNode } from "react";

export type PanelHeaderProps = { title: string; actions?: ReactNode };

/**
 * A short heading and optional action area at the top of a panel.
 *
 * Use when:
 * - naming a panel such as Changes
 * - pairing the panel title with local actions such as View all
 *
 * @kind layout
 */
export function PanelHeader({ title, actions }: PanelHeaderProps) {
  return (
    <header className="flex min-h-control-compact flex-wrap items-center justify-between gap-2">
      <h2 className="min-w-0 break-words text-caption font-medium text-field-ink">{title}</h2>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </header>
  );
}
