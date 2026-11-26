import type { ReactNode } from "react";

const headingTags = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

export type PanelHeaderProps = {
  /** The panel's name, such as Changes. A long title wraps. */
  title: string;
  /**
   * The title's heading level: one below the heading the panel sits under, such as 2 under the page's h1 or 3 inside a
   * section with an h2. It sets the outline screen readers navigate by; every level looks the same.
   * @default 2
   */
  level?: keyof typeof headingTags;
  /**
   * Controls for the panel's contents, such as a compact ghost Button for View all. They sit on the right and wrap below
   * the title when the panel is narrow.
   * @default undefined
   */
  actions?: ReactNode;
};

/**
 * The compact title at the top of a panel, with optional actions on the right, such as Changes with View all.
 *
 * Use when:
 * - naming a panel or card in a dense layout, such as Changes or Recent reviews
 * - pairing that name with actions on the panel's contents, such as View all
 *
 * Don't use when:
 * - titling a dialog: use Dialog
 * - titling a drawer: use Drawer
 *
 * @kind layout
 */
export function PanelHeader({ title, level = 2, actions }: PanelHeaderProps) {
  const Heading = headingTags[level];
  return (
    <div className="flex min-h-6 flex-wrap items-center justify-between gap-2">
      <Heading className="min-w-0 break-words text-caption font-medium text-ink">{title}</Heading>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}
