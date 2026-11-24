import { Tooltip as BaseTooltip } from "@base-ui/react/tooltip";
import type { ReactElement } from "react";
import { cx } from "../../cx";
import type { Styling } from "../../part";

export type TooltipProps = {
  /** The label. Plain text only; tooltips don't open on touch screens, so don't put anything essential here. */
  content: string;
  /**
   * The element the tooltip labels, such as a Button. It must have its own accessible name:
   * visible text, or an `aria-label` that matches `content` when it shows only an icon.
   */
  children: ReactElement;
  /** Which side of the element the tooltip opens on. Flips if it doesn't fit. */
  side?: BaseTooltip.Positioner.Props["side"];
  /** Opens the tooltip on first render, for stories and screenshots. */
  defaultOpen?: boolean;
} & Styling;

/** A short text label shown when the user hovers over or focuses `children`. */
export function Tooltip({ content, children, side = "top", defaultOpen, className }: TooltipProps) {
  return (
    <BaseTooltip.Root defaultOpen={defaultOpen}>
      <BaseTooltip.Trigger render={children} />
      <BaseTooltip.Portal>
        {/* sideOffset is pixels: Base UI takes a number, so this mirrors the space-1 token. */}
        <BaseTooltip.Positioner side={side} sideOffset={4}>
          <BaseTooltip.Popup
            className={cx(
              "max-w-xs origin-(--transform-origin) rounded-md border border-line bg-surface px-2 py-1 text-sm text-ink shadow-raised transition data-ending-style:opacity-0 data-instant:transition-none data-starting-style:opacity-0",
              className,
            )}
          >
            {content}
          </BaseTooltip.Popup>
        </BaseTooltip.Positioner>
      </BaseTooltip.Portal>
    </BaseTooltip.Root>
  );
}
