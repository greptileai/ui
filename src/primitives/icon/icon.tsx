import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import { cx } from "../../cx";

const sizeClasses = {
  sm: "size-3",
  md: "size-4",
  lg: "size-5",
  xl: "size-6",
} as const;

const toneClasses = {
  ink: "text-ink",
  muted: "text-ink-muted",
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
} as const;

export type IconProps = {
  /** A Phosphor icon component imported from `@phosphor-icons/react/ssr`. */
  icon: PhosphorIcon;
  /**
   * Square size: `sm` 12px, `md` 16px, `lg` 20px, `xl` 24px.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * Phosphor weight; match the weight of the text beside the icon.
   * @default "regular"
   */
  weight?: IconWeight;
  /**
   * The theme color to use instead of inheriting the surrounding text color.
   * @default undefined
   */
  tone?: keyof typeof toneClasses;
};

/**
 * A Phosphor icon sized with the theme's spacing tokens. Screen readers skip it; the nearby text or control's label names what it means.
 *
 * Use when:
 * - a symbol helps readers recognize an action or status already named in text
 * - an icon-only control needs a glyph and has its own accessible label
 *
 * @kind layout
 */
export function Icon({ icon: Glyph, size = "md", weight, tone }: IconProps) {
  return <Glyph aria-hidden weight={weight} className={cx("shrink-0", sizeClasses[size], tone && toneClasses[tone])} />;
}
