"use client";

import { useId, type ReactNode } from "react";
import { frontBubble } from "./messages-icon";

export function MessagesTypingFill({ children }: { children: ReactNode }) {
  const maskId = useId();
  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse" x={0} y={0} width={24} height={24} data-icon-messages-mask>
        <rect width={24} height={24} />
        <g>{children}</g>
      </mask>
      <path d={frontBubble} fill="currentColor" mask={`url(#${maskId})`} />
    </>
  );
}
