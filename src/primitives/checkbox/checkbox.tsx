"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import { CheckIcon, MinusIcon } from "@phosphor-icons/react";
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
 * - showing a partially selected group: set indeterminate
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
    <label className="flex w-fit items-start gap-2 text-field-value text-field-ink has-data-disabled:opacity-35">
      <span className="flex h-5 shrink-0 items-center">
        <BaseCheckbox.Root {...strip(props)} indeterminate={indeterminate} className={boxClasses}>
          <BaseCheckbox.Indicator className="flex items-center justify-center">
            {indeterminate ? <MinusIcon aria-hidden className="size-3" /> : <CheckIcon aria-hidden className="size-3" />}
          </BaseCheckbox.Indicator>
        </BaseCheckbox.Root>
      </span>
      {label}
    </label>
  );
}
