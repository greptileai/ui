"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import { CheckIcon, XIcon } from "@phosphor-icons/react/ssr";
import { strip, type Part } from "../../part";

type Removal =
  | {
      /**
       * Shows a remove button, and runs when it's pressed: remove the filter here. The button leaves with the chip, so
       * move focus too, such as to the next chip or the list it filters.
       * @default undefined
       */
      onRemove: () => void;
      /** The remove button's accessible name, such as "Remove Assigned to me filter". Required with `onRemove`. */
      removeLabel: string;
    }
  | { onRemove?: undefined; removeLabel?: never };

export type FilterChipProps = Omit<Part<Toggle.Props>, "children"> & {
  /** The filter's name, such as "Assigned to me". A long name stays on one line and ends in an ellipsis. */
  label: string;
} & Removal;

/**
 * A filter shown as a chip in a row of filters above a list or board, such as Assigned to me: people turn it on or off
 * in place, and can remove it. Pressed, it shows a check and a filled background.
 *
 * Use when:
 * - a row of filters above a list or board, which people turn on or off and remove, with the list updating right away
 * - letting people remove a filter they added, without opening a menu
 *
 * Don't use when:
 * - an on/off option among Buttons, such as Owners only in a table's bar or Pause in a toolbar: use Toggle
 * - displaying a static category or status: use Badge
 * - picking one value from a list of options: use Select
 * - running an action once, such as Clear filters: use Button
 *
 * @kind action
 */
export function FilterChip({ label, onRemove, removeLabel, disabled, ...props }: FilterChipProps) {
  return (
    <span
      className="inline-flex h-7 max-w-full items-stretch rounded-lg border border-surface-border bg-surface text-micro text-ink shadow-surface-raised transition ease-standard duration-standard has-data-pressed:bg-surface-muted has-data-pressed:shadow-none has-data-disabled:opacity-50"
    >
      <Toggle
        {...strip(props)}
        disabled={disabled}
        className="flex min-w-0 items-center gap-1 rounded-lg px-2 text-start outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      >
        <CheckIcon aria-hidden weight="bold" className="hidden size-3 shrink-0 in-data-pressed:block" />
        <span className="truncate">{label}</span>
      </Toggle>
      {onRemove && (
        <BaseButton
          type="button"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={onRemove}
          className="flex w-7 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        >
          <XIcon aria-hidden weight="bold" className="size-3" />
        </BaseButton>
      )}
    </span>
  );
}
