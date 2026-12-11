import { Children, isValidElement, type ReactNode } from "react";
import { cx } from "../../cx";

const toneClasses = {
  neutral: "bg-surface-muted text-ink-muted",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

const sizeClasses = {
  md: "px-2 text-caption font-medium",
  sm: "px-1 text-micro",
} as const;

function hasChildNodes(node: ReactNode): boolean {
  return isValidElement<{ children?: ReactNode }>(node) && node.props.children !== undefined;
}

function renderChildren(children: ReactNode, wrap: boolean): ReactNode {
  const parts: ReactNode[] = [];
  let inline: ReactNode[] = [];

  const flushInline = () => {
    if (inline.length === 0) return;
    parts.push(
      <span key={`t-${parts.length}`} className={cx("min-w-0", wrap ? "wrap-anywhere whitespace-normal" : "truncate")}>
        {inline}
      </span>,
    );
    inline = [];
  };

  for (const child of Children.toArray(children)) {
    if (typeof child === "string" || typeof child === "number" || hasChildNodes(child)) {
      inline.push(child);
    } else {
      flushInline();
      parts.push(child);
    }
  }
  flushInline();

  return parts;
}

export type BadgeProps = {
  /**
   * The badge's color, which carries its meaning, such as `danger` for Overdue.
   * @default "neutral"
   */
  tone?: keyof typeof toneClasses;
  /**
   * `md` for a status or category. `sm` for a count beside a label, such as a sidebar item's unread count: 11px
   * regular text, as tall as its line.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /** Adds a ring around the filled badge; the success outline uses brand green. @default "soft" */
  variant?: "soft" | "outlined";
  /** Lets the full label wrap in narrow containers rather than ending in an ellipsis. @default false */
  wrap?: boolean;
  /** A short label, optionally with an icon. */
  children: ReactNode;
};

/**
 * A short, non-interactive label that shows an item's status or category, such as Draft, Paused, or Overdue.
 *
 * Use when:
 * - the status of a row or record in a list or table
 * - a category or type shown next to an item's name
 *
 * Don't use when:
 * - a message that needs a sentence to explain, such as why a page is read-only or a save failed: use Alert
 * - something people click to run an action: use Button
 * - a state people can change, such as on or off: use Switch
 * - a filter people turn on or off, such as Owners only: use Toggle
 * - a filter in a row of filter chips, which people can remove: use FilterChip
 * - extra detail about a control, shown on hover or focus: use Tooltip
 * - a keyboard shortcut or keycap: use Kbd
 *
 * @kind feedback
 */
export function Badge({ tone = "neutral", size = "md", variant = "soft", wrap = false, children }: BadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex max-w-full items-center gap-1 overflow-hidden rounded-sm whitespace-nowrap",
        sizeClasses[size],
        size === "md" && (wrap ? "min-h-5" : "h-5"),
        toneClasses[tone],
        variant === "outlined" && (tone === "success" ? "ring-1 ring-brand-green" : "ring-1 ring-current"),
      )}
    >
      {renderChildren(children, wrap)}
    </span>
  );
}
