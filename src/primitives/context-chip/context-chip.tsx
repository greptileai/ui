"use client";

import type { ReactNode } from "react";
import { cx } from "../../cx";
import { Button } from "../button/button";

const icons = {
  repository: <path d="M2.5 4.5A1.5 1.5 0 0 1 4 3h2.5L8 4.5h4A1.5 1.5 0 0 1 13.5 6v5.5A1.5 1.5 0 0 1 12 13H4a1.5 1.5 0 0 1-1.5-1.5z" />,
  file: <path d="M9 2.5H4.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6M9 2.5 12.5 6M9 2.5V6h3.5" />,
  branch: (
    <>
      <circle cx="5" cy="4" r="1.5" />
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="11" cy="4" r="1.5" />
      <path d="M5 5.5v5M11 5.5c0 3-6 2-6 5" />
    </>
  ),
  issue: (
    <>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="8" cy="8" r="1" fill="currentColor" stroke="none" />
    </>
  ),
} satisfies Record<string, ReactNode>;

const endClasses = {
  removable: "pr-1",
  fixed: "pr-2",
} as const;

export type ContextChipProps = {
  /** What the chip names, which picks its icon. */
  kind: keyof typeof icons;
  /** The name, such as "greptile/studio" or "checkout.tsx". Long names wrap. */
  label: string;
  /**
   * Shows a button that removes the reference, named "Remove" and the label. It appears when the pointer is over the
   * chip or the button has keyboard focus, and always on touch screens. Runs when it's pressed: remove the reference
   * here. The button leaves with the chip, so move focus too, such as to the next chip or the composer.
   * @default undefined
   */
  onRemove?: () => void;
};

/**
 * Names a repository, file, branch, or issue attached to a conversation.
 *
 * Use when:
 * - a person or agent adds a context reference to the composer
 * - showing one reference with an optional remove action
 *
 * Don't use when:
 * - a file the person uploads, with its upload state: use Attachment
 * - a status or category: use Badge
 *
 * @kind layout
 */
export function ContextChip({ kind, label, onRemove }: ContextChipProps) {
  return (
    <span
      className={cx(
        "group/chip inline-flex min-h-7 max-w-full items-center gap-1 rounded-lg border border-line bg-surface pl-2 text-caption text-ink shadow-surface-raised",
        onRemove ? endClasses.removable : endClasses.fixed,
      )}
    >
      <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-3 shrink-0">
        {icons[kind]}
      </svg>
      <span className="min-w-0 wrap-anywhere">{label}</span>
      {onRemove && (
        <span className="flex shrink-0 transition-opacity ease-standard duration-standard pointer-fine:opacity-0 pointer-fine:group-hover/chip:opacity-100 pointer-fine:group-focus-within/chip:opacity-100">
          <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${label}`} onClick={onRemove}>
            <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-3">
              <path d="m4 4 8 8m0-8-8 8" />
            </svg>
          </Button>
        </span>
      )}
    </span>
  );
}
