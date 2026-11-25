"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const toneClasses = {
  default: "text-ink",
  danger: "text-danger",
} as const;

/**
 * A list of actions that opens from a button, such as a row's Duplicate, Move, Remove.
 *
 * Use when:
 * - several actions on one item that don't each need a visible button, such as a row's overflow menu
 * - related commands grouped behind one button, such as Export as CSV and Export as PDF
 *
 * Don't use when:
 * - choosing a value that stays selected and shows in the field, such as a status or an owner: use Select
 * - anything besides actions, such as help text or a small form: use Popover
 * - one or two actions that fit on the surface: use Button
 * - confirming the destructive action an item starts: the item opens it: use ConfirmDialog
 * - turning a setting on or off: use Switch
 * - switching between views of the same page: use Tabs
 *
 * @kind overlay
 */
export function Root(props: BaseMenu.Root.Props) {
  return <BaseMenu.Root {...strip(props)} />;
}

export function Trigger({ variant, size, ...props }: Part<BaseMenu.Trigger.Props> & ButtonLook) {
  return <BaseMenu.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

/** The list. Opens below the trigger, lined up with its start edge; use `align="end"` for a trigger at the end of a row. */
export function Content({
  side = "bottom",
  align = "start",
  ...props
}: Part<BaseMenu.Popup.Props> & Pick<BaseMenu.Positioner.Props, "side" | "align">) {
  return (
    <BaseMenu.Portal>
      {/* Base UI takes sideOffset in pixels, so this repeats the space-1 token. */}
      <BaseMenu.Positioner side={side} align={align} sideOffset={4}>
        <BaseMenu.Popup
          {...strip(props)}
          className="max-h-(--available-height) max-w-3xs min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-md border border-line bg-surface p-1 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** One action. Runs `onClick` and closes the menu. A `danger` item that destroys data should open a ConfirmDialog, not act directly. */
export function Item({ tone = "default", ...props }: Part<BaseMenu.Item.Props> & { tone?: keyof typeof toneClasses }) {
  return (
    <BaseMenu.Item
      {...strip(props)}
      className={cx(
        "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1 text-body outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted",
        toneClasses[tone],
      )}
    />
  );
}

export function Separator(props: Part<BaseMenu.Separator.Props>) {
  return <BaseMenu.Separator {...strip(props)} className="my-1 h-px bg-line" />;
}

export function Group(props: Part<BaseMenu.Group.Props>) {
  return <BaseMenu.Group {...strip(props)} className="flex flex-col" />;
}

/** Names a Group. Put it first inside the Group it labels. */
export function GroupLabel(props: Part<BaseMenu.GroupLabel.Props>) {
  return <BaseMenu.GroupLabel {...strip(props)} className="px-2 py-1 text-caption font-medium text-ink-muted select-none" />;
}
