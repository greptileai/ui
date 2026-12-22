import type { Icon, IconProps, IconWeight } from "@phosphor-icons/react";
import { SSRBase } from "@phosphor-icons/react/ssr";
import { createElement, forwardRef, type ReactElement } from "react";

const diamondBot = (
  <>
    <path
      d="M12 2.75L21.25 12L12 21.25L2.75 12L12 2.75Z"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path
      d="M10.75 11C10.75 10.5858 10.4142 10.25 10 10.25C9.58579 10.25 9.25 10.5858 9.25 11V13C9.25 13.4142 9.58579 13.75 10 13.75C10.4142 13.75 10.75 13.4142 10.75 13V11Z"
      fill="currentColor"
    />
    <path
      d="M14.75 11C14.75 10.5858 14.4142 10.25 14 10.25C13.5858 10.25 13.25 10.5858 13.25 11V13C13.25 13.4142 13.5858 13.75 14 13.75C14.4142 13.75 14.75 13.4142 14.75 13V11Z"
      fill="currentColor"
    />
  </>
);

const weights = new Map<IconWeight, ReactElement>([
  ["thin", diamondBot],
  ["light", diamondBot],
  ["regular", diamondBot],
  ["bold", diamondBot],
  ["fill", diamondBot],
  ["duotone", diamondBot],
]);

/** The diamond bot glyph uses the same artwork at every Phosphor weight. */
export const BotIcon: Icon = forwardRef<SVGSVGElement, IconProps>(function BotIcon(
  { color, ...props },
  ref,
) {
  return createElement(SSRBase, {
    ...props,
    ref,
    weights,
    viewBox: "0 0 24 24",
    fill: "none",
    // SSRBase applies its color prop to fill; this artwork uses currentColor.
    style: color === undefined ? props.style : { color, ...props.style },
  });
});
