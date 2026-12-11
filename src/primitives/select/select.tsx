"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { CaretRightIcon, CheckIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { panelPopupOffset } from "../../constants";
import { ScrollArea } from "../scroll-area/scroll-area";

const triggerClasses =
  "flex w-full cursor-default items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 text-start text-ink outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger data-popup-open:bg-surface-muted";

const sizeClasses = {
  compact: "h-6 text-micro",
  sm: "h-7 text-caption",
  md: "h-8 text-body",
  lg: "h-10 text-body",
} as const;

const popupClasses =
  "flex max-h-(--available-height) min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) flex-col overflow-hidden rounded-md border border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";

const itemClasses =
  "flex cursor-default items-center gap-2 rounded-sm px-2 py-1 text-caption text-ink-muted outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted data-highlighted:text-ink data-selected:text-ink";

export type RootProps<Value> = Omit<BaseSelect.Root.Props<Value>, "multiple">;

/**
 * Picks one value from a short, fixed list of options shown in a dropdown.
 *
 * Use when:
 * - choosing one value for a form from a known list, such as a role, time zone, or status
 * - a filter or sort order with a fixed set of choices
 *
 * Don't use when:
 * - a list of actions to run, such as Duplicate, Move, Remove, rather than a value to keep: use Menu
 * - a value people type freely: use Field
 * - choosing one of a few options that should all stay in view: use Radio
 * - a single yes/no choice: don't build a Yes/No select: use Checkbox
 * - an on/off setting that takes effect immediately: use Switch
 * - switching between views or panels of content on the same page: use Tabs
 * - choosing from a list too long to scan, such as a repository or a person: use Combobox
 *
 * @kind input
 */
export function Root<Value>(props: RootProps<Value>) {
  return <BaseSelect.Root {...strip(props)} />;
}

export type LabelProps = Part<BaseSelect.Label.Props>;

/** The visible label. Inside a `Field.Root`, use this rather than `Field.Label`. */
export function Label(props: LabelProps) {
  return <BaseSelect.Label {...strip(props)} className="cursor-default text-caption font-medium text-ink data-disabled:opacity-50" />;
}

export type TriggerProps = Part<BaseSelect.Trigger.Props, "onBlur"> & {
  /**
   * The control's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px, as on Field.Input. Next to a Button, use
   * the Button's size.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * An icon before the value, in a 16px slot, such as the selected option's icon. It's decorative, so screen readers
   * skip it: the value's text still has to say what was chosen.
   * @default undefined
   */
  leadingIcon?: ReactNode;
};

/** The control that opens the list. Put a `Value` inside it; the dropdown indicator is added for you. */
export function Trigger({ children, size = "md", leadingIcon, ...props }: TriggerProps) {
  return (
    <BaseSelect.Trigger {...strip(props)} className={cx(triggerClasses, sizeClasses[size])}>
      {leadingIcon != null && <LeadingIcon>{leadingIcon}</LeadingIcon>}
      {children}
      <BaseSelect.Icon className="flex shrink-0 items-center transition-transform ease-standard duration-standard data-popup-open:rotate-90 motion-reduce:transition-none">
        <CaretRightIcon aria-hidden weight="bold" className="size-3" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export type ValueProps = Part<BaseSelect.Value.Props>;

/** The selected item's label, or `placeholder` when nothing is selected. Pass `items` to `Root` so it shows the label, not the raw value. */
export function Value(props: ValueProps) {
  return <BaseSelect.Value {...strip(props)} className="min-w-0 flex-1 truncate data-placeholder:text-ink-muted" />;
}

export type ContentProps = Part<BaseSelect.Popup.Props>;

/** The dropdown list. Opens below the trigger, or above it when there's no room. */
export function Content({ children, ...props }: ContentProps) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={panelPopupOffset} className="outline-none">
        <BaseSelect.Popup {...strip(props)} className={popupClasses}>
          <ScrollArea>
            <BaseSelect.List className="flex flex-col gap-0.5 p-1 outline-none">{children}</BaseSelect.List>
          </ScrollArea>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type ItemProps = Part<BaseSelect.Item.Props> & {
  /**
   * An icon before the option's label, in a 16px slot. It's decorative, so screen readers skip it: the label still has
   * to name the option.
   * @default undefined
   */
  leadingIcon?: ReactNode;
};

/** One option. Its children are the label shown in the list. */
export function Item({ children, leadingIcon, ...props }: ItemProps) {
  return (
    <BaseSelect.Item {...strip(props)} className={itemClasses}>
      {leadingIcon != null && <LeadingIcon>{leadingIcon}</LeadingIcon>}
      <BaseSelect.ItemText className="min-w-0 flex-1">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="flex shrink-0 items-center">
        <CheckIcon aria-hidden weight="bold" className="size-3" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

function LeadingIcon({ children }: { children: ReactNode }) {
  return <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">{children}</span>;
}
