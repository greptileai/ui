import type { Icon as PhosphorIcon, IconWeight } from "@phosphor-icons/react";
import { ChatIcon, FlaskIcon, SquaresFourIcon } from "@phosphor-icons/react/ssr";
import { cx } from "../../cx";
import { StatusIndicator } from "../status-indicator/status-indicator";
import { BotIcon } from "./bot-icon";
import { AppsMotionGlyph, botAccents, chatAccents, labAccents } from "./motion-glyphs";

export {
  ChatIcon,
  FlaskIcon as LabsIcon,
  SquaresFourIcon as AppsIcon,
} from "@phosphor-icons/react/ssr";
export { BotIcon };
export { MessagesIcon } from "./messages-icon";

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
  /**
   * One playful, one-shot motion when the containing control is hovered or keyboard-focused.
   * `look` and `wink` animate BotIcon's outlined/duotone eyes; its `fill` weight stays still.
   * `deal`, `riffle`, `fan` move AppsIcon's four paths; `bubble`, `brew`, `cheers` add LabsIcon accents.
   * `pop`, `type`, `reply` animate ChatIcon's bubble; `spin`, `excited` animate BotIcon's body and eyes.
   * Disabled controls and people who prefer reduced motion always get a still icon.
   * @default undefined
   */
  hoverMotion?: "pop" | "type" | "reply" | "look" | "wink" | "spin" | "excited" | "deal" | "riffle" | "fan" | "bubble" | "brew" | "cheers";
  /**
   * Notification count shown in a badge. Zero hides it and counts above 99 show as 99+.
   * Include the actual count in the surrounding control's accessible label.
   * @default undefined
   */
  badgeCount?: number;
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
export function Icon({ icon: Glyph, size = "md", weight, mirrored, shrink = true, tone, hoverMotion, badgeCount = 0 }: IconProps) {
  const MotionGlyph = hoverMotion && Glyph === SquaresFourIcon ? AppsMotionGlyph : Glyph;
  const accents = !hoverMotion ? undefined : Glyph === FlaskIcon ? labAccents : Glyph === ChatIcon ? chatAccents : Glyph === BotIcon ? botAccents : undefined;
  const glyph = (
    <MotionGlyph
      aria-hidden
      weight={weight}
      mirrored={mirrored}
      data-hover-motion={hoverMotion}
      className={cx(sizeClasses[size], !shrink && "shrink-0", tone && toneClasses[tone], hoverMotion && "overflow-visible") || undefined}
    >
      {accents}
    </MotionGlyph>
  );
  if (!(badgeCount > 0)) return glyph;

  return (
    <span aria-hidden className={cx("relative inline-flex", !shrink && "shrink-0")}>
      {glyph}
      <span className="pointer-events-none absolute start-full top-0 flex -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2">
        <StatusIndicator count={badgeCount} />
      </span>
    </span>
  );
}
