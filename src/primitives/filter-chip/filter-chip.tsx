"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { strip, type Part } from "../../part";

type Removal = { onRemove: () => void; removeLabel: string } | { onRemove?: undefined; removeLabel?: never };
export type FilterChipProps = Omit<Part<Toggle.Props>, "children"> & { label: string } & Removal;

/**
 * An inline filter toggle with an optional separate remove action.
 *
 * Use when:
 * - turning a visible filter criterion on or off
 * - letting people remove a filter criterion without opening a menu
 * Don't use when:
 * - displaying a static category or status: use Badge
 * - opening a list of options to choose from: use Select
 *
 * @kind action
 */
export function FilterChip({ label, onRemove, removeLabel, disabled, ...props }: FilterChipProps) {
  return (
    <span className="inline-flex min-h-7 max-w-full items-stretch rounded-filter-chip border border-transparent bg-surface text-micro text-ink shadow-surface-raised has-data-pressed:border-line has-data-pressed:bg-surface-chip has-data-pressed:shadow-none has-data-disabled:opacity-50">
      <Toggle {...strip(props)} disabled={disabled} className="flex min-w-0 items-center gap-1 rounded-filter-chip px-2 text-start outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
        <CheckIcon aria-hidden className="size-3 shrink-0" />
        {label}
      </Toggle>
      {onRemove && (
        <BaseButton type="button" aria-label={removeLabel} disabled={disabled} onClick={onRemove} className="flex w-7 shrink-0 items-center justify-center rounded-filter-chip outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
          <XIcon aria-hidden className="size-3" />
        </BaseButton>
      )}
    </span>
  );
}
