"use client";

import { FileTextIcon, GitBranchIcon, XIcon } from "@phosphor-icons/react/ssr";
import { cx } from "../../cx";
import { Button } from "../../primitives/button/button";
import { Tooltip } from "../../primitives/tooltip/tooltip";

const icons = {
  repository: FileTextIcon,
  file: FileTextIcon,
  branch: GitBranchIcon,
  issue: FileTextIcon,
} as const;

const endClasses = {
  removable: "pr-1",
  fixed: "pr-2",
} as const;

export type ContextChipProps = {
  /** What the chip names, which picks its icon. */
  kind: keyof typeof icons;
  /** The name, such as "greptile/studio" or "checkout.tsx". Long names stay on one line and end in an ellipsis. */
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
  const Icon = icons[kind];
  return (
    <span
      className={cx(
        "group/chip inline-flex h-7 max-w-full items-center gap-1 rounded-lg border border-line bg-surface pl-2 text-caption text-ink shadow-surface-raised",
        onRemove ? endClasses.removable : endClasses.fixed,
      )}
    >
      <Icon aria-hidden className="size-3 shrink-0" />
      <Tooltip content={label}>
        <span className="min-w-0 truncate">{label}</span>
      </Tooltip>
      {onRemove && (
        <span className="flex shrink-0 transition-opacity ease-standard duration-standard pointer-fine:opacity-0 pointer-fine:group-hover/chip:opacity-100 pointer-fine:group-focus-within/chip:opacity-100">
          <Button type="button" variant="ghost" size="icon" aria-label={`Remove ${label}`} onClick={onRemove}>
            <XIcon aria-hidden className="size-3" />
          </Button>
        </span>
      )}
    </span>
  );
}
