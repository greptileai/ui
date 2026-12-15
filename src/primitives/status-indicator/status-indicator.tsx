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
      /** Use a muted, padded pill for standalone row counts. @default false */
      pill?: boolean;
      icon?: never;
      tone?: never;
    }
  | {
      count?: never;
      pill?: never;
      /** Phosphor glyph for the status. Omit for a small unread dot. @default undefined */
      icon?: PhosphorIcon;
      /** Color of the glyph and its background. @default "neutral" */
      tone?: keyof typeof toneClasses;
    }
);

/**
 * A compact status glyph, unread dot, or count badge that sits beside an item or in the corner of an icon.
 *
 * Use when:
 * - a title needs an unread mark or count
 * - a compact row needs a status glyph or a muted unread count pill
 *
 * Don't use when:
 * - there is room for the status in words: use Badge
 *
 * @kind layout
 */
export function StatusIndicator({ label, count, pill = false, icon: Glyph, tone = "neutral" }: StatusIndicatorProps) {
  const displayCount = count !== undefined && count > 0 ? String(count > 99 ? "99+" : count) : undefined;
  if (!Glyph && count !== undefined && !displayCount) return null;
  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-full",
        Glyph
          ? cx("size-4", toneClasses[tone])
          : displayCount
            ? pill
              ? "min-h-icon-badge bg-surface-muted px-1.5 text-ink-muted"
              : cx("bg-info-subtle text-info", displayCount.length === 1 ? "size-icon-badge" : "min-h-icon-badge min-w-icon-badge px-0.5")
            : "size-2 bg-brand-pond",
      )}
    >
      {Glyph && <Glyph aria-hidden className="size-2.5 shrink-0" />}
      {displayCount && (
        <span className={cx("trim-count-text text-micro leading-none lining-nums tabular-nums", pill ? "font-medium" : "font-semibold")}>
          {displayCount}
        </span>
      )}
    </span>
  );
}
