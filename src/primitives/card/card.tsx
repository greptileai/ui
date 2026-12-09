import type { ReactNode } from "react";

export type CardProps = { children: ReactNode };

/**
 * Frames related content and controls on a raised surface. The caller lays out the content inside.
 *
 * Use when:
 * - grouping related controls or content on one surface, such as a set of preferences
 * - framing content and its actions in a panel
 * Don't use when:
 * - comparing records in aligned columns: use Table
 * - framing a single structured row with a title and actions: use Item
 * - giving feedback that needs a distinct tone: use Alert
 *
 * @kind layout
 */
export function Card({ children }: CardProps) {
  return (
    <div className="min-w-0 rounded-lg border border-line bg-surface text-ink shadow-surface-raised">
      {children}
    </div>
  );
}
