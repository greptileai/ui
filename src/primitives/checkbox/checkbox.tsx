"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const boxClasses =
  "flex size-4 items-center justify-center rounded-sm border border-ink-muted bg-surface text-surface outline-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:border-ink data-checked:bg-ink data-indeterminate:border-ink data-indeterminate:bg-ink data-invalid:border-danger";

export type CheckboxProps = Omit<Part<BaseCheckbox.Root.Props, "onBlur">, "children" | "parent"> & {
  /** The visible label. Clicking it toggles the checkbox. */
  label: ReactNode;
};

/**
 * A labelled yes/no choice that's saved when the form it belongs to is submitted.
 *
 * Use when:
 * - accepting terms or opting in to something as part of a form
 * - choosing any number of options from a short list: one Checkbox per option
 * - a box that selects a whole list, when only some of it is selected: set indeterminate
 *
 * Don't use when:
 * - an on/off setting that takes effect immediately, with no Save button: use Switch
 * - choosing exactly one option from a list: use Select
 * - running an action right away, such as Export: use Button
 *
 * @kind input
 */
export function Checkbox({ label, indeterminate, ...props }: CheckboxProps) {
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      <span className="flex h-5 shrink-0 items-center">
        <BaseCheckbox.Root {...strip(props)} indeterminate={indeterminate} className={boxClasses}>
          <BaseCheckbox.Indicator className="flex">
            <Mark indeterminate={indeterminate} />
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
      </span>
      {label}
    </label>
  );
}

function Mark({ indeterminate }: { indeterminate?: boolean }) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="size-3">
      <path d={indeterminate ? "M4 8h8" : "m3 8.5 3.5 3.5 6.5-8"} />
    </svg>
  );
}
