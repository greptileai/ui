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
      /** Unread count beside the glyph; zero omits the number. Values above 99 display as 99+. @default undefined */
      count?: number;
      /** Phosphor glyph for the status. Omit for a small unread dot. @default undefined */
      icon?: PhosphorIcon;
      /** Color of the glyph and its background. @default "neutral" */
      tone?: keyof typeof toneClasses;
    }
);

/**
 * A compact status pill, unread dot, or count badge that sits beside an item or in the corner of an icon.
 *
 * Use when:
 * - a title needs an unread mark or count
 * - a compact row needs a status glyph with an optional unread count
 *
 * Don't use when:
 * - there is room for the status in words: use Badge
 *
 * @kind layout
 */
export function StatusIndicator({ label, count, icon: Glyph, tone = "neutral" }: StatusIndicatorProps) {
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
          ? cx(displayCount ? "h-4 min-h-icon-badge gap-1 px-1" : "size-4", toneClasses[tone])
          : displayCount
            ? cx("bg-info-subtle text-info", displayCount.length === 1 ? "size-icon-badge" : "min-h-icon-badge min-w-icon-badge px-0.5")
            : "size-2 bg-brand-pond",
      )}
    >
      {Glyph && <Glyph aria-hidden className="size-2.5 shrink-0" />}
      {displayCount && (
        <span className={cx("trim-count-text text-micro leading-none lining-nums tabular-nums", Glyph ? "font-medium text-ink-muted" : "font-semibold")}>
          {displayCount}
        </span>
      )}
    </span>
  );
}
