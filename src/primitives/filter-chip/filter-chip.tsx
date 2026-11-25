"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { useRef } from "react";
import { strip, type Part } from "../../part";

type Removal =
  | {
      /** Remove the chip from the rendered list. Runs after the exit transition. */
      onRemove: () => void;
      removeLabel: string;
    }
  | { onRemove?: undefined; removeLabel?: never };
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
  const chipRef = useRef<HTMLSpanElement>(null);

  function remove() {
    const chip = chipRef.current;
    if (!chip || !onRemove || chip.hasAttribute("data-removing")) return;

    chip.dataset.removing = "";
    const finish = () => {
      if (!chip.isConnected) return;
      delete chip.dataset.removing;
      onRemove();
    };
    // Reading the animations applies data-removing, so the exit transitions have started. Like Base UI's dialogs and
    // menus, wait for every finite one to end, not for a named animation.
    const exits = chip.getAnimations().filter((animation) => animation.effect?.getTiming().iterations !== Infinity);
    void Promise.all(exits.map((animation) => animation.finished)).then(finish, finish);
  }

  return (
    <span ref={chipRef} className="inline-flex min-h-7 max-w-full items-stretch rounded-filter-chip border border-transparent bg-surface text-micro text-ink shadow-surface-raised transition ease-standard duration-standard data-removing:pointer-events-none data-removing:scale-95 data-removing:opacity-0 has-data-pressed:border-line has-data-pressed:bg-surface-chip has-data-pressed:shadow-none has-data-disabled:opacity-50">
      <Toggle {...strip(props)} disabled={disabled} className="flex min-w-0 items-center gap-1 rounded-filter-chip px-2 text-start outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
        <CheckIcon aria-hidden className="size-3 shrink-0" />
        {label}
      </Toggle>
      {onRemove && (
        <BaseButton type="button" aria-label={removeLabel} disabled={disabled} onClick={remove} className="flex w-7 shrink-0 items-center justify-center rounded-filter-chip outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
          <XIcon aria-hidden className="size-3" />
        </BaseButton>
      )}
    </span>
  );
}
