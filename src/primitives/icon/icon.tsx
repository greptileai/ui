import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import { cx } from "../../cx";

const sizeClasses = {
  inherit: undefined,
  xs: "size-2.5",
  sm: "size-3",
  "sm-md": "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-6",
  "2xl": "size-7",
} as const;

const toneClasses = {
  ink: "text-ink",
  muted: "text-ink-muted",
  info: "text-info",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  accent: "text-accent",
} as const;

export type IconProps = {
  /** A Phosphor icon component imported from `@phosphor-icons/react/ssr`. */
  icon: PhosphorIcon;
  /**
   * Square size: `xs` 10px, `sm` 12px, `sm-md` 14px, `md` 16px, `lg` 20px, `xl` 24px, `2xl` 28px.
   * `inherit` uses Phosphor's default `1em`, which follows the surrounding font size.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * Phosphor weight; match the weight of the text beside the icon.
   * @default "regular"
   */
  weight?: IconWeight;
  /**
   * Flip a directional glyph horizontally.
   * @default false
   */
  mirrored?: boolean;
  /**
   * Whether the icon may shrink in a flex row. Set to false to preserve its size in a crowded row.
   * @default true
   */
  shrink?: boolean;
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
export function Icon({ icon: Glyph, size = "md", weight, mirrored, shrink = true, tone }: IconProps) {
  return (
    <Glyph
      aria-hidden
      weight={weight}
      mirrored={mirrored}
      className={cx(sizeClasses[size], !shrink && "shrink-0", tone && toneClasses[tone]) || undefined}
    />
  );
}
