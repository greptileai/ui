"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Toggle } from "@base-ui/react/toggle";
import { useRef } from "react";
import { flushSync } from "react-dom";
import { strip, type Part } from "../../part";

const focusable = 'button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])';

type Removal =
  | {
      /**
       * Shows a remove button, and runs after the chip's exit transition: remove the filter here. If focus was in the
       * chip, it moves to the control next to it, or the one before it when the chip was last.
       * @default undefined
       */
      onRemove: () => void;
      /** The remove button's accessible name, such as "Remove Assigned to me filter". Required with `onRemove`. */
      removeLabel: string;
    }
  | { onRemove?: undefined; removeLabel?: never };

export type FilterChipProps = Omit<Part<Toggle.Props>, "children"> & {
  /** The filter's name, such as "Assigned to me". Long names wrap. */
  label: string;
} & Removal;

/**
 * A filter people turn on or off in place, such as "Assigned to me" above a list, with an optional button that
 * removes it. Pressed, it shows a check and a filled background.
 *
 * Use when:
 * - turning a visible filter on or off, with the list updating right away
 * - letting people remove a filter they added, without opening a menu
 *
 * Don't use when:
 * - displaying a static category or status: use Badge
 * - picking one value from a list of options: use Select
 * - running an action once, such as Clear filters: use Button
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
      const next = chip.contains(document.activeElement) ? neighbor(chip) : undefined;
      flushSync(onRemove);
      if (chip.isConnected) delete chip.dataset.removing;
      else if (next?.isConnected) next.focus();
    };
    // Reading the animations applies data-removing, so the exit transitions have started. Like Base UI's dialogs and
    // menus, wait for every finite one to end, not for a named animation.
    const exits = chip.getAnimations().filter((animation) => animation.effect?.getTiming().iterations !== Infinity);
    void Promise.all(exits.map((animation) => animation.finished)).then(finish, finish);
  }

  return (
    <span
      ref={chipRef}
      className="inline-flex min-h-7 max-w-full items-stretch rounded-lg border border-line bg-surface text-micro text-ink shadow-surface-raised transition ease-standard duration-standard has-data-pressed:bg-surface-muted has-data-pressed:shadow-none has-data-disabled:opacity-50 data-removing:pointer-events-none data-removing:scale-95 data-removing:opacity-0"
    >
      <Toggle
        {...strip(props)}
        disabled={disabled}
        className="flex min-w-0 items-center gap-1 rounded-lg px-2 text-start outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      >
        <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="hidden size-3 shrink-0 in-data-pressed:block">
          <path d="m3 8.5 3.5 3.5 6.5-8" />
        </svg>
        {label}
      </Toggle>
      {onRemove && (
        <BaseButton
          type="button"
          aria-label={removeLabel}
          disabled={disabled}
          onClick={remove}
          className="flex w-7 shrink-0 items-center justify-center rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        >
          <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="size-3">
            <path d="m4 4 8 8m0-8-8 8" />
          </svg>
        </BaseButton>
      )}
    </span>
  );
}

/** The first control in the element after the chip, or before it when the chip is last. */
function neighbor(chip: HTMLElement) {
  for (const sibling of [chip.nextElementSibling, chip.previousElementSibling]) {
    const target = sibling?.matches(focusable) ? sibling : sibling?.querySelector(focusable);
    if (target instanceof HTMLElement) return target;
  }
}
