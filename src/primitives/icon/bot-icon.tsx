import type { Icon, IconProps, IconWeight } from "@phosphor-icons/react";
import { SSRBase } from "@phosphor-icons/react/ssr";
import { createElement, forwardRef, type ReactElement } from "react";

// Normalize the diamond's visual area once, while retaining Phosphor stroke weights.
const opticalScale = 7 / 6;

const diamond = "M12 2.75L21.25 12L12 21.25L2.75 12L12 2.75Z";
const leftEye = "M10.75 11C10.75 10.5858 10.4142 10.25 10 10.25C9.58579 10.25 9.25 10.5858 9.25 11V13C9.25 13.4142 9.58579 13.75 10 13.75C10.4142 13.75 10.75 13.4142 10.75 13V11Z";
const rightEye = "M14.75 11C14.75 10.5858 14.4142 10.25 14 10.25C13.5858 10.25 13.25 10.5858 13.25 11V13C13.25 13.4142 13.5858 13.75 14 13.75C14.4142 13.75 14.75 13.4142 14.75 13V11Z";

const regularEyes = (
  <>
    <path data-icon-eye="left" d={leftEye} fill="currentColor" />
    <path data-icon-eye="right" d={rightEye} fill="currentColor" />
  </>
);

function roundedEyes(width: number) {
  return (
    <>
      <rect data-icon-eye="left" x={10 - width / 2} y="10.25" width={width} height="3.5" rx={width / 2} fill="currentColor" />
      <rect data-icon-eye="right" x={14 - width / 2} y="10.25" width={width} height="3.5" rx={width / 2} fill="currentColor" />
    </>
  );
}

function outlinedBot(strokeWidth: number, eyes = regularEyes) {
  return (
    <>
      <path d={diamond} stroke="currentColor" strokeWidth={strokeWidth / opticalScale} strokeLinejoin="round" />
      {eyes}
    </>
  );
}

const regularBot = outlinedBot(1.5);
const filledBot = <path d={`${diamond}${leftEye}${rightEye}`} fill="currentColor" fillRule="evenodd" />;
const duotoneBot = (
  <>
    <path d={diamond} fill="currentColor" opacity="0.2" />
    {regularBot}
  </>
);

const weights = new Map<IconWeight, ReactElement>([
  ["thin", outlinedBot(0.75, roundedEyes(1))],
  ["light", outlinedBot(1.125)],
  ["regular", regularBot],
  ["bold", outlinedBot(2.25, roundedEyes(2))],
  ["fill", filledBot],
  ["duotone", duotoneBot],
]);

const motionWeights = new Map<IconWeight, ReactElement>(
  [...weights].map(([weight, artwork]) => [
    weight,
    <g key={weight} data-icon-bot>
      <g transform={`translate(-2 -2) scale(${opticalScale})`}>{artwork}</g>
    </g>,
  ]),
);

/** The Figma diamond is optically normalized to match Phosphor icons at the same size. */
export const BotIcon: Icon = forwardRef<SVGSVGElement, IconProps>(function BotIcon(
  { color, weight = "light", ...props },
  ref,
) {
  return createElement(SSRBase, {
    ...props,
    ref,
    weight,
    weights: motionWeights,
    viewBox: "0 0 24 24",
    fill: "none",
    // SSRBase applies its color prop to fill; this artwork uses currentColor.
    style: color === undefined ? props.style : { color, ...props.style },
  });
});
