"use client";

import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CaretRightIcon, CheckIcon, MagnifyingGlassIcon, MinusIcon } from "@phosphor-icons/react/ssr";
import { cx } from "../../cx";
import { Link } from "../../link";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";
import { popupOffset } from "../../constants";

const itemClasses =
  "nav-leading-icon flex min-h-7 cursor-default items-center gap-1.5 rounded-md px-2 py-1 text-caption outline-none select-none active:bg-surface-muted data-disabled:opacity-50 data-highlighted:not-active:bg-surface-muted/50";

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
 * - related actions behind a menu item: SubmenuRoot and SubmenuTrigger, with FilterProvider for a searchable list
 * - picking one option that applies right away, such as Sort by or the current workspace: a RadioGroup of RadioItems
 * - toggling several options without closing the menu, such as multi-select filters: CheckboxItem
 * - links to other pages that don't fit on the surface: LinkItem
 *
 * Don't use when:
 * - one action should run directly, with related actions behind a chevron: use SplitButton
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

export type TriggerProps = Part<BaseMenu.Trigger.Props, "onClick"> & ButtonLook & {
  /**
   * Keep a ghost icon button's pressed background while its menu is open.
   * @default false
   */
  pressedWhenOpen?: boolean;
};

export function Trigger({ variant, size, pressedWhenOpen = false, ...props }: TriggerProps) {
  return (
    <BaseMenu.Trigger
      {...strip(props)}
      data-pressed-when-open={pressedWhenOpen ? "" : undefined}
      render={<Button variant={variant} size={size} />}
    />
  );
}

export type SubmenuRootProps = BaseMenu.SubmenuRoot.Props;

/** Holds one nested menu inside the parent menu's Content. */
export function SubmenuRoot(props: SubmenuRootProps) {
  return <BaseMenu.SubmenuRoot {...strip(props)} />;
}

export type SubmenuTriggerProps = Part<BaseMenu.SubmenuTrigger.Props, "onClick">;

/** Opens a nested menu on hover, click, or via the keyboard. */
export function SubmenuTrigger({ children, ...props }: SubmenuTriggerProps) {
  return (
    <BaseMenu.SubmenuTrigger {...strip(props)} className={cx(itemClasses, "group text-ink data-popup-open:bg-surface-muted data-popup-open:data-highlighted:bg-surface-muted")}>
      {children}
      <CaretRightIcon aria-hidden weight="light" className="ms-auto size-3 shrink-0 transition-transform ease-standard duration-standard group-data-popup-open:rotate-90 motion-reduce:transition-none" />
    </BaseMenu.SubmenuTrigger>
  );
}

export type FilterProviderProps = BaseMenu.FilterProvider.Props;

/** Wrap the Root or SubmenuRoot for a searchable menu. Put Input, Empty, and List in its Content. */
export function FilterProvider(props: FilterProviderProps) {
  return <BaseMenu.FilterProvider {...strip(props)} />;
}

export type InputProps = Part<BaseMenu.Input.Props>;

/** Filters the current menu's items. Give the search field an accessible name. */
export function Input(props: InputProps) {
  return (
    <div className="relative -mx-1 flex items-center border-b border-line px-2 pb-1 text-ink-muted">
      <BaseMenu.Input
        {...strip(props)}
        className="min-h-6 min-w-0 flex-1 rounded-sm bg-transparent ps-7 pe-1 text-caption text-ink outline-none placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      />
      <MagnifyingGlassIcon aria-hidden className="pointer-events-none absolute start-3 size-4" />
    </div>
  );
}

export type EmptyProps = Part<BaseMenu.Empty.Props>;

/** A message displayed when the filter has no results. */
export function Empty(props: EmptyProps) {
  return <BaseMenu.Empty {...strip(props)} className="px-2 py-1 text-caption text-ink-muted" />;
}

export type ListProps = Part<BaseMenu.List.Props>;

/** Groups the items below a menu's filter input. */
export function List(props: ListProps) {
  return <BaseMenu.List {...strip(props)} className="flex min-h-0 flex-col gap-0.5 overflow-y-auto" />;
}

export type ContentProps = Part<BaseMenu.Popup.Props> & {
  /**
   * The side of the trigger the list opens on. It flips when there's no room, unless `flip` is off.
   * @default "bottom" for top-level menus, "inline-end" for submenus
   */
  side?: BaseMenu.Positioner.Props["side"];
  /**
   * Which edge of the trigger the list lines up with. Use `end` for a trigger at the end of a row.
   * @default "start"
   */
  align?: BaseMenu.Positioner.Props["align"];
  /**
   * Whether the list moves to the opposite side when there's no room. Turn it off for a list that should always open
   * on its `side`, such as a product switcher at the top of a sidebar.
   * @default true
   */
  flip?: boolean;
};

/** The list of items. */
export function Content({ side, align = "start", flip = true, ...props }: ContentProps) {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner
        side={side}
        align={align}
        sideOffset={popupOffset}
        collisionAvoidance={flip ? undefined : { side: "none" }}
      >
        <BaseMenu.Popup
          {...strip(props)}
          className="flex max-h-(--available-height) max-w-3xs min-w-(--anchor-width) origin-(--transform-origin) flex-col gap-0.5 overflow-y-auto rounded-lg border border-line bg-surface p-1 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

export type ItemProps = Part<BaseMenu.Item.Props, "onClick"> & {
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
      className={cx(itemClasses, toneClasses[tone])}
    />
  );
}

export type LinkItemProps = Part<BaseMenu.LinkItem.Props> & {
  /** Where the link goes. It renders with the app's link component, so the app's router handles the click. */
  href: string;
};

/** One link to another page. Pass `closeOnClick` when the page stays open, such as a new tab. */
export function LinkItem({ href, ...props }: LinkItemProps) {
  return (
    <BaseMenu.LinkItem
      {...strip(props)}
      render={<Link href={href} />}
      className={cx(itemClasses, "wrap-break-word text-ink no-underline")}
    />
  );
}

export type RadioGroupProps = Part<BaseMenu.RadioGroup.Props>;

/**
 * Holds RadioItems, one of which is checked. Control it with `value` and `onValueChange`: the menu's content unmounts
 * when it closes, so a `defaultValue` would reset each time the menu opens.
 */
export function RadioGroup(props: RadioGroupProps) {
  return <BaseMenu.RadioGroup {...strip(props)} className="flex flex-col gap-0.5" />;
}

export type RadioItemProps = Part<BaseMenu.RadioItem.Props>;

/**
 * One option in a RadioGroup. The checked one shows a check at the end. It keeps the menu open unless `closeOnClick` is
 * set, which suits a choice that applies right away, such as switching workspace.
 */
export function RadioItem({ children, ...props }: RadioItemProps) {
  return (
    <BaseMenu.RadioItem {...strip(props)} className={cx(itemClasses, "text-ink")}>
      <span className="nav-leading-icon flex min-w-0 flex-1 items-center gap-1.5">{children}</span>
      <BaseMenu.RadioItemIndicator className="flex shrink-0">
        <CheckIcon aria-hidden weight="regular" className="size-4" />
      </BaseMenu.RadioItemIndicator>
    </BaseMenu.RadioItem>
  );
}

const checkboxBoxClasses =
  "flex size-3.5 shrink-0 items-center justify-center rounded-sm border text-surface transition-colors ease-standard duration-standard";

const checkboxStateClasses = {
  default: "border-ink-muted bg-surface in-data-checked:border-ink in-data-checked:bg-ink",
  indeterminate: "border-ink bg-ink",
} as const;

export type CheckboxItemProps = Part<BaseMenu.CheckboxItem.Props> & {
  /**
   * Shows a partial selection (minus) when only some child options in a nested tier are checked.
   * @default false
   */
  indeterminate?: boolean;
};

/**
 * One toggleable option in a menu, shown with a leading checkbox. Stays open when toggled unless `closeOnClick` is set,
 * so people can check several filters in one pass.
 */
export function CheckboxItem({ children, indeterminate = false, ...props }: CheckboxItemProps) {
  const state = indeterminate ? "indeterminate" : "default";
  const content = (
    <>
      <span aria-hidden className={cx(checkboxBoxClasses, checkboxStateClasses[state])}>
        {indeterminate ? (
          <MinusIcon aria-hidden weight="bold" className="size-3" />
        ) : (
          <BaseMenu.CheckboxItemIndicator className="flex">
            <CheckIcon aria-hidden weight="bold" className="size-3" />
          </BaseMenu.CheckboxItemIndicator>
        )}
      </span>
      <span className="nav-leading-icon flex min-w-0 flex-1 items-center gap-1.5">{children}</span>
    </>
  );

  if (indeterminate) {
    return (
      <BaseMenu.CheckboxItem {...strip(props)} aria-checked="mixed" className={cx(itemClasses, "text-ink")}>
        {content}
      </BaseMenu.CheckboxItem>
    );
  }

  return (
    <BaseMenu.CheckboxItem {...strip(props)} className={cx(itemClasses, "text-ink")}>
      {content}
    </BaseMenu.CheckboxItem>
  );
}

export type SeparatorProps = Part<BaseMenu.Separator.Props>;

export function Separator(props: SeparatorProps) {
  return <BaseMenu.Separator {...strip(props)} className="my-1 h-px bg-line" />;
}

export type GroupProps = Part<BaseMenu.Group.Props>;

export function Group(props: GroupProps) {
  return <BaseMenu.Group {...strip(props)} className="flex flex-col gap-0.5" />;
}

export type GroupLabelProps = Part<BaseMenu.GroupLabel.Props>;

/** Names a Group. Put it first inside the Group it labels. */
export function GroupLabel(props: GroupLabelProps) {
  return <BaseMenu.GroupLabel {...strip(props)} className="px-2 py-1 text-caption font-medium text-ink-muted select-none" />;
}
