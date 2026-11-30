"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { strip, type Part } from "../../part";
import { panelPopupOffset } from "../../constants";

const inputClasses =
  "h-8 w-full rounded-md border border-line bg-surface px-3 text-body text-ink outline-none transition-colors ease-standard duration-standard placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger";

const popupClasses =
  "max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) overflow-y-auto rounded-md border border-line bg-surface p-1 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";

const itemClasses =
  "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1 text-body text-ink outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted";

export type RootProps<Value> = Omit<BaseCombobox.Root.Props<Value>, "multiple">;

/**
 * Picks one value from a list by typing to filter it: a text field with the matching options in a dropdown under it.
 *
 * Use when:
 * - choosing one value from a list too long to scan, such as a repository, a person, or a time zone
 * - finding an option the app supplies and acting on it, such as inserting a mention
 *
 * Don't use when:
 * - choosing one value from a short, fixed list: use Select
 * - a list of actions to run, such as Duplicate, Move, Remove: use Menu
 * - a value people type freely: use Field
 *
 * @kind input
 */
export function Root<Value>(props: RootProps<Value>) {
  return <BaseCombobox.Root {...strip(props)} />;
}

export type InputProps = Part<BaseCombobox.Input.Props, "onChange" | "onBlur" | "onKeyDown">;

/** The text field people type in to filter the list. Label it with `Field.Label` inside a `Field.Root`, or with `aria-label`. */
export function Input(props: InputProps) {
  return <BaseCombobox.Input {...strip(props)} className={inputClasses} />;
}

export type ContentProps = Part<BaseCombobox.Popup.Props>;

/** The dropdown under the field. Put `Empty` and `List` inside it. It opens below the field, or above it when there's no room. */
export function Content(props: ContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner align="start" sideOffset={panelPopupOffset} className="outline-none">
        <BaseCombobox.Popup {...strip(props)} className={popupClasses} />
      </BaseCombobox.Positioner>
    </BaseCombobox.Portal>
  );
}

export type EmptyProps = Part<BaseCombobox.Empty.Props>;

/** What the dropdown says when nothing matches, such as "No repositories found." It shows only then. */
export function Empty(props: EmptyProps) {
  return <BaseCombobox.Empty {...strip(props)} className="px-2 py-1 text-body text-ink-muted empty:p-0" />;
}

export type ListProps = Part<BaseCombobox.List.Props>;

/** The options. Pass a function as children, called with each of `Root`'s `items` that matches, returning an `Item`. */
export function List(props: ListProps) {
  return <BaseCombobox.List {...strip(props)} className="flex flex-col outline-none" />;
}

export type ItemProps = Part<BaseCombobox.Item.Props>;

/** One option. `value` is the item it stands for; its children are what the list shows. The chosen one has a check. */
export function Item({ children, ...props }: ItemProps) {
  return (
    <BaseCombobox.Item {...strip(props)} className={itemClasses}>
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      <BaseCombobox.ItemIndicator className="flex shrink-0">
        <CheckIcon aria-hidden weight="bold" className="size-4" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}
