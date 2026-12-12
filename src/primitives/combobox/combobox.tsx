"use client";

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { CheckIcon } from "@phosphor-icons/react/ssr";
import { strip, type Part } from "../../part";
import { panelPopupOffset } from "../../constants";
import { BoxedComboboxInput, type ComboboxInputProps, type InputSize } from "../field/text-control";
import { ScrollArea } from "../scroll-area/scroll-area";

const popupClasses =
  "flex max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col overflow-hidden rounded-md border border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";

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

export type InputProps = ComboboxInputProps & {
  /**
   * The field's height, the same as Field.Input's: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px.
   * @default "md"
   */
  size?: InputSize;
};

/** The text field people type in to filter the list. Label it with `Field.Label` inside a `Field.Root`, or with `aria-label`. */
export function Input({ size = "md", ...props }: InputProps) {
  return <BoxedComboboxInput {...strip(props)} size={size} />;
}

export type ContentProps = Part<BaseCombobox.Popup.Props>;

/** The dropdown under the field. Put `Empty` and `List` inside it. It opens below the field, or above it when there's no room. */
export function Content({ children, ...props }: ContentProps) {
  return (
    <BaseCombobox.Portal>
      <BaseCombobox.Positioner align="start" sideOffset={panelPopupOffset} className="outline-none">
        <BaseCombobox.Popup {...strip(props)} className={popupClasses}>
          <ScrollArea>
            <div className="p-1">{children}</div>
          </ScrollArea>
        </BaseCombobox.Popup>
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
  return <BaseCombobox.List {...strip(props)} className="flex flex-col gap-0.5 outline-none" />;
}

export type ItemProps = Part<BaseCombobox.Item.Props>;

/** One option. `value` is the item it stands for; its children are what the list shows. The chosen one has a check. */
export function Item({ children, ...props }: ItemProps) {
  return (
    <BaseCombobox.Item {...strip(props)} className={itemClasses}>
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      <BaseCombobox.ItemIndicator className="flex shrink-0">
        <CheckIcon aria-hidden weight="regular" className="size-4" />
      </BaseCombobox.ItemIndicator>
    </BaseCombobox.Item>
  );
}
