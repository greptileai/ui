"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const toneClasses = {
  default: "text-ink",
  danger: "text-danger",
} as const;

export type RootProps = BaseMenu.Root.Props;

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
export function Root(props: RootProps) {
  return <BaseMenu.Root {...strip(props)} />;
}

export type TriggerProps = Part<BaseMenu.Trigger.Props> & ButtonLook;

export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseMenu.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type ContentProps = Part<BaseMenu.Popup.Props> & {
  /**
   * The side of the trigger the list opens on. It flips when there's no room.
   * @default "bottom"
   */
  side?: BaseMenu.Positioner.Props["side"];
  /**
   * Which edge of the trigger the list lines up with. Use `end` for a trigger at the end of a row.
   * @default "start"
   */
  align?: BaseMenu.Positioner.Props["align"];
  /**
   * The element the list renders into.
   * @default document.body
   */
  portalContainer?: BaseMenu.Portal.Props["container"];
};

/** The list of items. */
export function Content({ side = "bottom", align = "start", portalContainer, ...props }: ContentProps) {
  return (
    <BaseMenu.Portal container={portalContainer}>
      {/* Base UI takes sideOffset in pixels, so this repeats the space-1 token. */}
      <BaseMenu.Positioner side={side} align={align} sideOffset={4}>
        <BaseMenu.Popup
          {...strip(props)}
          className="max-h-(--available-height) max-w-sm min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-menu bg-surface p-2 text-ink shadow-surface-raised outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export type ItemProps = Part<BaseMenu.Item.Props> & {
  /**
   * `danger` colors an item that destroys something, such as Delete.
   * @default "default"
   */
  tone?: keyof typeof toneClasses;
};

/** One action. Runs `onClick` and closes the menu. A `danger` item that destroys data should open a ConfirmDialog, not act directly. */
export function Item({ tone = "default", ...props }: ItemProps) {
  return (
    <BaseMenu.Item
      {...strip(props)}
      className={cx(
        "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1 text-body outline-none select-none data-disabled:opacity-50 data-highlighted:bg-menu-hover",
        toneClasses[tone],
      )}
    />
  );
}

export type SeparatorProps = Part<BaseMenu.Separator.Props>;

export function Separator(props: SeparatorProps) {
  return <BaseMenu.Separator {...strip(props)} className="my-1 h-px bg-line" />;
}

export type GroupProps = Part<BaseMenu.Group.Props>;

export function Group(props: GroupProps) {
  return <BaseMenu.Group {...strip(props)} className="flex flex-col" />;
}

export type GroupLabelProps = Part<BaseMenu.GroupLabel.Props>;

/** Names a Group. Put it first inside the Group it labels. */
export function GroupLabel(props: GroupLabelProps) {
  return <BaseMenu.GroupLabel {...strip(props)} className="px-2 py-1 text-caption font-medium text-ink-muted select-none" />;
}
