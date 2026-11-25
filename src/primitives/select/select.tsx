import { Select as BaseSelect } from "@base-ui/react/select";
import { cx } from "../../cx";
import type { Part } from "../../part";

const triggerClasses =
  "flex h-8 w-full cursor-default items-center justify-between gap-2 rounded-md border border-line bg-surface px-3 text-left text-md text-ink outline-none select-none transition-colors hover:not-data-disabled:bg-surface-muted focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:ring-danger data-popup-open:bg-surface-muted";

const popupClasses =
  "min-w-(--anchor-width) max-w-(--available-width) origin-(--transform-origin) rounded-md border border-line bg-surface text-ink shadow-overlay outline-none transition data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0";

const itemClasses =
  "flex cursor-default items-center gap-2 rounded-sm px-2 py-1 text-md text-ink outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted";

/** Single selection only. Pass `items` so `Value` shows the selected item's label instead of its raw value. */
function Root<Value>(props: Omit<BaseSelect.Root.Props<Value>, "multiple">) {
  return <BaseSelect.Root {...props} />;
}

/** The visible label. Inside a `Field.Root`, use this rather than `Field.Label`. */
function Label({ className, ...props }: Part<BaseSelect.Label.Props>) {
  return <BaseSelect.Label {...props} className={cx("cursor-default text-md font-medium text-ink", className)} />;
}

/** The control that opens the list. Put a `Value` inside it; the dropdown indicator is added for you. */
function Trigger({ className, children, ...props }: Part<BaseSelect.Trigger.Props>) {
  return (
    <BaseSelect.Trigger {...props} className={cx(triggerClasses, className)}>
      {children}
      <BaseSelect.Icon className="flex shrink-0 text-ink-muted">
        <ChevronsIcon />
      </BaseSelect.Icon>
    </BaseSelect.Trigger>
  );
}

/** The selected item's label, or `placeholder` when nothing is selected. */
function Value({ className, ...props }: Part<BaseSelect.Value.Props>) {
  return <BaseSelect.Value {...props} className={cx("min-w-0 flex-1 truncate data-placeholder:text-ink-muted", className)} />;
}

/** The dropdown list. Opens below the trigger, or above it when there's no room. */
function Content({ className, children, ...props }: Part<BaseSelect.Popup.Props>) {
  return (
    <BaseSelect.Portal>
      <BaseSelect.Positioner alignItemWithTrigger={false} sideOffset={4} className="outline-none">
        <BaseSelect.Popup {...props} className={cx(popupClasses, className)}>
          <BaseSelect.List className="max-h-(--available-height) overflow-y-auto p-1 outline-none">{children}</BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  );
}

/** One option. Its children are the label shown in the list. */
function Item({ className, children, ...props }: Part<BaseSelect.Item.Props>) {
  return (
    <BaseSelect.Item {...props} className={cx(itemClasses, className)}>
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

export const Select = Object.freeze({ Root, Label, Trigger, Value, Content, Item });
