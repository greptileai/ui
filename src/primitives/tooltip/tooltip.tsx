"use client";

import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";
import { hoverOpenDelay, popupOffset } from "../../constants";

export type TooltipProps = {
  /** The label. Plain text only; tooltips don't open on touch screens, so don't put anything essential here. */
  content: string;
  /**
   * The element the tooltip labels, such as a Button. It must have its own accessible name:
   * visible text, or an `aria-label` that matches `content` when it shows only an icon.
   */
  children: ReactElement;
  /**
   * Which side of the element the tooltip opens on. Flips if it doesn't fit.
   * @default "top"
   */
  side?: BaseTooltip.Positioner.Props["side"];
  /**
   * How many milliseconds to wait before opening on hover.
   * @default 300 (hoverOpenDelay)
   */
  delay?: number;
  /** Opens the tooltip on first render, for stories and screenshots. */
  defaultOpen?: boolean;
};

/**
 * A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens. Pass `delay={0}` to open immediately on hover.
 *
 * Use when:
 * - naming a button that shows only an icon
 * - a hint that helps but isn't needed, such as a keyboard shortcut or the full text of a truncated label
 *
 * Don't use when:
 * - information the user needs to finish the task, or that touch-screen users must see: use Popover
 * - anything besides plain text, such as a link, a button, or a heading: use Popover
 * - explaining a form field or showing its error: use Field
 * - a status that should always be visible, such as Draft or Paused: use Badge
 * - previewing where a link in running text goes: use LinkPreview
 *
 * @kind overlay
 */
export function Tooltip({ content, children, side = "top", delay = hoverOpenDelay, defaultOpen }: TooltipProps) {
  return (
    <BaseTooltip.Root defaultOpen={defaultOpen}>
      <BaseTooltip.Trigger render={children} delay={delay} />
      <BaseTooltip.Portal>
        <BaseTooltip.Positioner side={side} sideOffset={popupOffset}>
          <BaseTooltip.Popup className="max-w-3xs origin-(--transform-origin) rounded-lg bg-ink px-2 py-1 text-micro text-surface shadow-overlay transition ease-standard duration-standard data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0">
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
