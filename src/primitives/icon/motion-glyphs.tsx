import type { Icon, IconProps, IconWeight } from "@phosphor-icons/react";
import { SSRBase } from "@phosphor-icons/react/ssr";
import { createElement, forwardRef, type ReactElement } from "react";
import { frontBubble, messagesStrokeWidths, rearFill, rearOutline } from "./messages-icon";
import { MessagesTypingFill } from "./messages-typing-fill";

// The selected Phosphor SquaresFour geometry, split into independently movable cards.
// Each weight reuses its top-left path at the original four positions.
const cardPaths = {
  thin: "M104,44H56A12,12,0,0,0,44,56v48a12,12,0,0,0,12,12h48a12,12,0,0,0,12-12V56A12,12,0,0,0,104,44Zm4,60a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V56a4,4,0,0,1,4-4h48a4,4,0,0,1,4,4Z",
  light: "M104,42H56A14,14,0,0,0,42,56v48a14,14,0,0,0,14,14h48a14,14,0,0,0,14-14V56A14,14,0,0,0,104,42Zm2,62a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V56a2,2,0,0,1,2-2h48a2,2,0,0,1,2,2Z",
  regular: "M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Z",
  bold: "M100,36H56A20,20,0,0,0,36,56v44a20,20,0,0,0,20,20h44a20,20,0,0,0,20-20V56A20,20,0,0,0,100,36ZM96,96H60V60H96Z",
  fill: "M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Z",
};

const weights = new Map<IconWeight, ReactElement>(
  (["thin", "light", "regular", "bold", "fill", "duotone"] as const).map((weight) => {
    const step = weight === "bold" ? 100 : 96;
    return [weight, <>{[[0, 0], [step, 0], [0, step], [step, step]].map(([x, y], index) => (
      <g key={index} transform={`translate(${x} ${y})`}>
        <g data-icon-card={index + 1}>
          {weight === "duotone" && <path d="M112,56v48a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8h48A8,8,0,0,1,112,56Z" opacity="0.2" />}
          <path d={cardPaths[weight === "duotone" ? "regular" : weight]} />
        </g>
      </g>
    ))}</>];
  }),
);

// Internal motion rendering only; the public AppsIcon and all non-opt-in uses stay unchanged.
export const AppsMotionGlyph: Icon = forwardRef<SVGSVGElement, IconProps>(function AppsMotionGlyph({ weight = "light", ...props }, ref) {
  return createElement(SSRBase, { ...props, ref, weight, weights });
});

const messagesAccents = <>
  <circle data-icon-dot="1" cx="6.3" cy="9" r="0.86" />
  <circle data-icon-dot="2" cx="9.75" cy="9" r="0.86" />
  <circle data-icon-dot="3" cx="13.2" cy="9" r="0.86" />
</>;

function makeMessagesWeights(typing: boolean) {
  return new Map<IconWeight, ReactElement>(
    (["thin", "light", "regular", "bold", "fill", "duotone"] as const).map((weight) => {
      const strokeWidth = weight === "fill" ? undefined : messagesStrokeWidths[weight === "duotone" ? "regular" : weight];
      const fill = weight === "fill" ? "currentColor" : "none";
      const stroke = strokeWidth === undefined ? undefined : "currentColor";
      return [weight, <>
        <g data-icon-bubble-rear>
          <path d={weight === "fill" ? rearFill : rearOutline} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
        </g>
        <g data-icon-bubble-front>
          {typing && weight === "fill" ? (
            <MessagesTypingFill>{messagesAccents}</MessagesTypingFill>
          ) : (
            <>
              {weight === "duotone" && <path d={frontBubble} fill="currentColor" opacity="0.2" />}
              <path d={frontBubble} fill={fill} stroke={stroke} strokeWidth={strokeWidth} strokeLinejoin="round" />
              {typing && messagesAccents}
            </>
          )}
        </g>
      </>];
    }),
  );
}

const messagesWeights = makeMessagesWeights(false);
const messagesTypingWeights = makeMessagesWeights(true);

export const MessagesMotionGlyph = forwardRef<SVGSVGElement, IconProps & { "data-hover-motion"?: string }>(function MessagesMotionGlyph(
  { color, weight = "regular", ...props }, ref,
) {
  const glyphProps = {
    ...props,
    ref,
    weight,
    weights: props["data-hover-motion"] === "type" ? messagesTypingWeights : messagesWeights,
    viewBox: "0 0 24 24",
    "data-icon-messages": "",
    style: color === undefined ? props.style : { color, ...props.style },
  };
  return createElement(SSRBase, glyphProps);
});

export const labAccents = <>
  <circle data-icon-bubble="1" cx="116" cy="176" r="10" fill="none" stroke="currentColor" strokeWidth="9" />
  <circle data-icon-bubble="2" cx="144" cy="184" r="7" fill="none" stroke="currentColor" strokeWidth="8" />
  <circle data-icon-bubble="3" cx="126" cy="192" r="5" fill="currentColor" />
  <path data-icon-clink d="M276 0l14-14M280 22h20M257 -12V-30" fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
</>;

export const chatAccents = <>
  <circle data-icon-dot="1" cx="88" cy="126" r="11" />
  <circle data-icon-dot="2" cx="128" cy="126" r="11" />
  <circle data-icon-dot="3" cx="168" cy="126" r="11" />
</>;

export const botAccents = <>
  <path data-icon-spark="1" d="M3 4L1 2M21 4l2-2M12 1v-2" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
</>;
