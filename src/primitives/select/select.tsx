"use client";

import { Select as BaseSelect } from "@base-ui/react/select";
import { CaretDownIcon, CheckIcon } from "@phosphor-icons/react";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { popupOffset } from "../../constants";

const triggerClasses =
  "flex w-full cursor-default items-center justify-between gap-2 rounded-field border border-field-line bg-field-surface px-3 py-1 text-start text-field-ink select-none transition-colors ease-standard duration-standard focus-visible:border-field-focus focus-visible:outline-hidden data-disabled:opacity-40 data-invalid:border-field-error data-invalid:focus-visible:inset-ring-1 data-invalid:focus-visible:inset-ring-field-focus";

const controlSizeClasses = {
  compact: "min-h-control-compact text-control-compact",
  sm: "min-h-7 text-caption",
  md: "min-h-8 text-field-value",
  lg: "min-h-10 text-field-value",
} as const;

type ControlSize = keyof typeof controlSizeClasses;

const popupClasses =
  "min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-field border border-field-line bg-field-surface text-field-ink outline-none transition ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0";

const itemClasses =
  "flex cursor-default items-center gap-2 px-select-options py-1 text-field-value text-field-muted outline-none select-none data-disabled:opacity-40 data-highlighted:bg-field-line data-highlighted:text-field-ink data-selected:text-field-ink";

export type RootProps<Value> = Omit<BaseSelect.Root.Props<Value>, "multiple">;

/**
 * Picks one value from a short, fixed list of options shown in a dropdown.
 *
 * Use when:
 * - choosing one value for a form from a known list, such as a role, time zone, or status
 * - a filter or sort order with a fixed set of choices
 * - showing an icon beside the trigger value or an option: pass leadingIcon and keep a text label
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
  return <BaseSelect.Label {...strip(props)} className="cursor-default text-caption font-medium text-field-ink in-data-disabled:opacity-40" />;
}

export type TriggerProps = Part<BaseSelect.Trigger.Props, "onBlur">;

/** The control that opens the list. Put a `Value` inside it; the dropdown indicator is added for you. */
export function Trigger({ children, controlSize = "md", leadingIcon, ...props }: TriggerProps & { controlSize?: ControlSize; leadingIcon?: ReactNode }) {
  return (
    <BaseSelect.Trigger {...strip(props)} data-select-trigger="" className={cx(triggerClasses, controlSizeClasses[controlSize])}>
      {leadingIcon != null && <LeadingIcon>{leadingIcon}</LeadingIcon>}
      {children}
      <BaseSelect.Icon className="flex shrink-0 items-center">
        <CaretDownIcon aria-hidden className="size-3" />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

export type ValueProps = Part<BaseSelect.Value.Props>;

/** The selected item's label, or `placeholder` when nothing is selected. Pass `items` to `Root` so it shows the label, not the raw value. */
export function Value(props: ValueProps) {
  return <BaseSelect.Value {...strip(props)} className="min-w-0 flex-1 truncate data-placeholder:text-field-muted" />;
}

export type ContentProps = Part<BaseSelect.Popup.Props>;

/** The dropdown list. Pass portalContainer when the Select is inside a locally themed area. */
export function Content({ children, portalContainer, ...props }: ContentProps & { portalContainer?: BaseSelect.Portal.Props["container"] }) {
  return (
    <BaseSelect.Portal container={portalContainer}>
      <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={popupOffset} className="outline-none">
        <BaseSelect.Popup {...strip(props)} className={popupClasses}>
          <BaseSelect.List className="max-h-(--available-height) overflow-y-auto py-select-list-inset outline-none">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

export type ItemProps = Part<BaseSelect.Item.Props>;

/** One option. Its children are the label shown in the list. */
export function Item({ children, leadingIcon, ...props }: ItemProps & { leadingIcon?: ReactNode }) {
  return (
    <BaseSelect.Item {...strip(props)} className={itemClasses}>
      {leadingIcon != null && <LeadingIcon>{leadingIcon}</LeadingIcon>}
      <BaseSelect.ItemText className="min-w-0 flex-1">{children}</BaseSelect.ItemText>
      <BaseSelect.ItemIndicator className="flex shrink-0 items-center">
        <CheckIcon aria-hidden className="size-3" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  );
}

function LeadingIcon({ children }: { children: ReactNode }) {
  return <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center">{children}</span>;
}
