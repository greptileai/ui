"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { strip, type Part } from "../../part";
import { popupOffset } from "../../constants";

const triggerClasses =
  "flex h-8 w-full cursor-default items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 text-left text-body text-ink outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger data-popup-open:bg-surface-muted";

const popupClasses =
  "min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-md border border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";

const itemClasses =
  "flex cursor-default items-center gap-2 rounded-sm px-2 py-1 text-body text-ink outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted";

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
 * - a single yes/no choice: don't build a Yes/No select: use Checkbox
 * - an on/off setting that takes effect immediately: use Switch
 * - switching between views or panels of content on the same page: use Tabs
 *
 * @kind input
 */
export function Root<Value>(props: RootProps<Value>) {
  return <BaseSelect.Root {...strip(props)} />;
}

export type LabelProps = Part<BaseSelect.Label.Props>;

/** The visible label. Inside a `Field.Root`, use this rather than `Field.Label`. */
export function Label(props: LabelProps) {
  return <BaseSelect.Label {...strip(props)} className="cursor-default text-body font-medium text-ink" />;
}

export type TriggerProps = Part<BaseSelect.Trigger.Props>;

/** The control that opens the list. Put a `Value` inside it; the dropdown indicator is added for you. */
export function Trigger({ children, ...props }: TriggerProps) {
  return (
    <BaseSelect.Trigger {...strip(props)} className={triggerClasses}>
      {children}
      <BaseSelect.Icon className="flex shrink-0 text-ink-muted">
        <ChevronsIcon />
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
      <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={popupOffset} className="outline-none">
        <BaseSelect.Popup {...strip(props)} className={popupClasses}>
          <BaseSelect.List className="max-h-(--available-height) overflow-y-auto p-1 outline-none">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type ItemProps = Part<BaseSelect.Item.Props>;

/** One option. Its children are the label shown in the list. */
export function Item({ children, ...props }: ItemProps) {
  return (
    <BaseSelect.Item {...strip(props)} className={itemClasses}>
      <BaseSelect.ItemText className="min-w-0 flex-1">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="flex shrink-0">
        <CheckIcon />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

function ChevronsIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="m5 6 3-3 3 3M5 10l3 3 3-3" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="m3 8.5 3.5 3.5 6.5-8" />
    </svg>
  );
}
