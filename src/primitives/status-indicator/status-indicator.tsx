import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { cx } from "../../cx";

const toneClasses = {
  info: "bg-info-subtle text-info",
  neutral: "bg-surface-muted text-ink-muted",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
  success: "bg-success-subtle text-success",
} as const;

export type StatusIndicatorProps = {
  /** Accessible name for a standalone indicator; omit for an indicator explained by nearby content. @default undefined */
  label?: string;
} & (
  | {
      /** Unread count; values above 99 display as 99+. @default undefined */
      count: number;
      icon?: never;
      tone?: never;
    }
  | {
      count?: never;
      /** Phosphor glyph for the status. Omit for a small unread dot. @default undefined */
      icon?: PhosphorIcon;
      /** Color of the glyph and its background. @default "neutral" */
      tone?: keyof typeof toneClasses;
    }
);

/**
 * A compact status glyph, unread dot, or count that sits beside an item or in the corner of an icon.
 *
 * Use when:
 * - a title needs an unread mark or count
 * - a compact row has space for a status glyph but not a text label
 *
 * Don't use when:
 * - there is room for the status in words: use Badge
 *
 * @kind layout
 */
export function StatusIndicator({ label, count, icon: Glyph, tone = "neutral" }: StatusIndicatorProps) {
  if (count !== undefined && !(count > 0)) return null;
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        count !== undefined
          ? "min-h-icon-badge min-w-icon-badge bg-info-subtle px-0.5 text-micro leading-none font-semibold text-info tabular-nums"
          : Glyph
            ? cx("size-4", toneClasses[tone])
            : "size-2 bg-brand-pond",
      )}
    >
      {count !== undefined ? (count > 99 ? "99+" : count) : Glyph && <Glyph aria-hidden className="size-2.5" />}
    </span>
  );
}
