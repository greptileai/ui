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
  /** An optional shortcut label, such as N. The application implements the shortcut. */
  shortcut?: string;
  /** Keep the popup in a local theme scope when it differs from the document. */
  portalContainer?: BaseTooltip.Portal.Props["container"];
  /** Opens the tooltip on first render, for stories and screenshots. */
  defaultOpen?: boolean;
};

/**
 * A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens.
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
 *
 * @kind overlay
 */
export function Tooltip({ content, children, side = "top", defaultOpen, shortcut, portalContainer }: TooltipProps) {
  return (
    <BaseTooltip.Root defaultOpen={defaultOpen}>
      <BaseTooltip.Trigger render={children} delay={hoverOpenDelay} />
      <BaseTooltip.Portal container={portalContainer}>
        <BaseTooltip.Positioner side={side} sideOffset={popupOffset}>
          <BaseTooltip.Popup className="max-w-3xs origin-(--transform-origin) rounded-lg bg-tooltip-surface px-tooltip-padding-inline py-tooltip-padding-block text-field-message text-tooltip-ink transition ease-standard duration-standard data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0">
            {shortcut ? `${content} · ${shortcut}` : content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
