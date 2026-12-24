import type { Icon, IconProps, IconWeight } from "@phosphor-icons/react";
import { SSRBase } from "@phosphor-icons/react/ssr";
import { createElement, forwardRef, type ReactElement } from "react";

export const frontBubble = "M3.75 3.75H15.75A1.5 1.5 0 0 1 17.25 5.25V12.75A1.5 1.5 0 0 1 15.75 14.25H6.5L2.25 17.75V5.25A1.5 1.5 0 0 1 3.75 3.75Z";
export const rearOutline = "M17.25 9.75H20.25A1.5 1.5 0 0 1 21.75 11.25V21.25L18.25 18.25H12.75A1.5 1.5 0 0 1 11.25 16.75V14.25";
export const rearFill = "M18.5 9.75H20.25A1.5 1.5 0 0 1 21.75 11.25V21.25L18.25 18.25H12.75A1.5 1.5 0 0 1 11.25 16.75V15.5H15.75A2.75 2.75 0 0 0 18.5 12.75Z";

export const messagesStrokeWidths = {
  thin: 0.75,
  light: 1.125,
  regular: 1.5,
  bold: 2.25,
};

function outlinedMessages(strokeWidth: number) {
  return <path d={frontBubble + rearOutline} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinejoin="round" />;
}

const regularMessages = outlinedMessages(messagesStrokeWidths.regular);
const filledMessages = <path d={frontBubble + rearFill} fill="currentColor" />;
const duotoneMessages = (
  <>
    <path d={frontBubble} fill="currentColor" opacity="0.2" />
    {regularMessages}
  </>
);

const weights = new Map<IconWeight, ReactElement>([
  ["thin", outlinedMessages(messagesStrokeWidths.thin)],
  ["light", outlinedMessages(messagesStrokeWidths.light)],
  ["regular", regularMessages],
  ["bold", outlinedMessages(messagesStrokeWidths.bold)],
  ["fill", filledMessages],
  ["duotone", duotoneMessages],
]);

/** The Messages glyph pairs a rectangular chat bubble with a smaller reply bubble. */
export const MessagesIcon: Icon = forwardRef<SVGSVGElement, IconProps>(function MessagesIcon(
  { color, weight = "light", ...props },
  ref,
) {
  return createElement(SSRBase, {
    ...props,
    ref,
    weight,
    weights,
    viewBox: "0 0 24 24",
    style: color === undefined ? props.style : { color, ...props.style },
  });
});
