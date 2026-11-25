"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import type { Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

export function Root(props: BasePopover.Root.Props) {
  return <BasePopover.Root {...props} />;
}

export function Trigger({ variant, size, ...props }: Part<BasePopover.Trigger.Props> & ButtonLook) {
  return <BasePopover.Trigger {...props} render={<Button variant={variant} size={size} />} />;
}

/** The panel. Opens below the trigger, centered on it, and flips or shifts to stay on screen. */
export function Content({
  side = "bottom",
  align = "center",
  ...props
}: Part<BasePopover.Popup.Props> & Pick<BasePopover.Positioner.Props, "side" | "align">) {
  return (
    <BasePopover.Portal>
      {/* sideOffset is pixels: Base UI takes a number, so this mirrors the space-2 token. */}
      <BasePopover.Positioner side={side} align={align} sideOffset={8} className="max-w-(--available-width)">
        <BasePopover.Popup
          {...props}
          className="flex max-h-(--available-height) max-w-sm origin-(--transform-origin) flex-col gap-2 overflow-y-auto rounded-lg border border-line bg-surface p-4 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export function Title(props: Part<BasePopover.Title.Props>) {
  return <BasePopover.Title {...props} className="text-body font-semibold text-ink" />;
}

export function Description(props: Part<BasePopover.Description.Props>) {
  return <BasePopover.Description {...props} className="text-body text-ink-muted" />;
}

export function Close({ variant, size, ...props }: Part<BasePopover.Close.Props> & ButtonLook) {
  return <BasePopover.Close {...props} render={<Button variant={variant} size={size} />} />;
}
