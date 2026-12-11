"use client";

import { Popover as BasePopover } from "@base-ui/react/popover";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook, type ButtonProps } from "../button/button";
import { ScrollArea } from "../scroll-area/scroll-area";
import { panelPopupOffset } from "../../constants";

export type RootProps = BasePopover.Root.Props;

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
 * - previewing where a link in running text goes: use LinkPreview
 *
 * @kind overlay
 */
export function Root(props: RootProps) {
  return <BasePopover.Root {...strip(props)} />;
}

export type TriggerProps = Part<BasePopover.Trigger.Props, "onClick"> &
  ButtonLook & {
    /**
     * Shows a spinner in the trigger while a pick is saving.
     * @default false
     */
    loading?: ButtonProps["loading"];
  };

export function Trigger({ variant, size, loading, ...props }: TriggerProps) {
  return <BasePopover.Trigger {...strip(props)} render={<Button variant={variant} size={size} loading={loading} />} />;
}

export type ContentProps = Part<BasePopover.Popup.Props> & {
  /**
   * The side of the trigger the panel opens on. It flips or shifts to stay on screen.
   * @default "bottom"
   */
  side?: BasePopover.Positioner.Props["side"];
  /**
   * Which part of the trigger the panel lines up with.
   * @default "center"
   */
  align?: BasePopover.Positioner.Props["align"];
};

/** The panel. */
export function Content({ side = "bottom", align = "center", children, ...props }: ContentProps) {
  return (
    <BasePopover.Portal>
      <BasePopover.Positioner side={side} align={align} sideOffset={panelPopupOffset} className="max-w-(--available-width)">
        <BasePopover.Popup
          {...strip(props)}
          className="flex max-h-(--available-height) max-w-sm origin-(--transform-origin) flex-col overflow-hidden rounded-lg border border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        >
          <ScrollArea>
            <div className="flex flex-col gap-2 p-4">{children}</div>
          </ScrollArea>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

export type TitleProps = Part<BasePopover.Title.Props>;

export function Title(props: TitleProps) {
  return <BasePopover.Title {...strip(props)} className="text-body font-semibold text-ink" />;
}

export type DescriptionProps = Part<BasePopover.Description.Props>;

export function Description(props: DescriptionProps) {
  return <BasePopover.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export type CloseProps = Part<BasePopover.Close.Props, "onClick"> & ButtonLook;

export function Close({ variant, size, ...props }: CloseProps) {
  return <BasePopover.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
