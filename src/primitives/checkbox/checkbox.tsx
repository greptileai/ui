"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const boxClasses =
  "flex size-4 items-center justify-center rounded-sm border border-ink-muted bg-surface text-on-primary outline-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:border-primary data-checked:bg-primary data-invalid:border-danger";

export type CheckboxProps = Omit<Part<BaseCheckbox.Root.Props>, "children" | "indeterminate" | "parent"> & {
  /** The visible label. Clicking it toggles the checkbox. */
  label: ReactNode;
};

/**
 * A labelled yes/no choice that's saved when the form it belongs to is submitted.
 *
 * Use when:
 * - accepting terms or opting in to something as part of a form
 * - choosing any number of options from a short list: one Checkbox per option
 *
 * Don't use when:
 * - an on/off setting that takes effect immediately, with no Save button: use Switch
 * - choosing exactly one option from a list: use Select
 * - running an action right away, such as Export: use Button
 *
 * @kind input
 */
export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      <span className="flex h-5 shrink-0 items-center">
        <BaseCheckbox.Root {...strip(props)} className={boxClasses}>
          <BaseCheckbox.Indicator className="flex">
            <CheckIcon />
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
      </span>
      {label}
    </label>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-3">
      <path d="m3 8.5 3.5 3.5 6.5-8" />
    </svg>
  );
}
