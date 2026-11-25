"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

/**
 * A small panel that opens from a button and stays anchored to it, for help text or a quick one- or two-field edit. The rest of the page stays usable.
 *
 * Use when:
 * - help or details about a control that need more than a short label, such as a sentence with a link
 * - a quick edit of one or two fields in place, such as renaming an item or setting a due date
 *
 * Don't use when:
 * - a list of actions to pick from, such as Duplicate, Move, Remove: use Menu
 * - choosing one value from a list of options for a form field: use Select
 * - a short label for a button or other element, shown on hover or focus: use Tooltip
 * - a form with more than two fields, or a task that should block the page until it's done: use Dialog
 * - asking the user to confirm a destructive action: use ConfirmDialog
 * - an item's full details, or content long enough to scroll: use Drawer
 *
 * @kind overlay
 */
export function Root(props: BasePopover.Root.Props) {
  return <BasePopover.Root {...strip(props)} />;
}

export function Trigger({ variant, size, ...props }: Part<BasePopover.Trigger.Props> & ButtonLook) {
  return <BasePopover.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

/** The panel. Opens below the trigger, centered on it, and flips or shifts to stay on screen. */
export function Content({
  side = "bottom",
  align = "center",
  ...props
}: Part<BasePopover.Popup.Props> & Pick<BasePopover.Positioner.Props, "side" | "align">) {
  return (
    <BasePopover.Portal>
      {/* Base UI takes sideOffset in pixels, so this repeats the space-2 token. */}
      <BasePopover.Positioner side={side} align={align} sideOffset={8} className="max-w-(--available-width)">
        <BasePopover.Popup
          {...strip(props)}
          className="flex max-h-(--available-height) max-w-sm origin-(--transform-origin) flex-col gap-2 overflow-y-auto rounded-lg border border-line bg-surface p-4 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export function Title(props: Part<BasePopover.Title.Props>) {
  return <BasePopover.Title {...strip(props)} className="text-body font-semibold text-ink" />;
}

export function Description(props: Part<BasePopover.Description.Props>) {
  return <BasePopover.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export function Close({ variant, size, ...props }: Part<BasePopover.Close.Props> & ButtonLook) {
  return <BasePopover.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
