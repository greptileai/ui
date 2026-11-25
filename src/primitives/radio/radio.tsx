"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

/**
 * A visible set of mutually exclusive choices for a form. Label the group with aria-label or aria-labelledby.
 *
 * Use when:
 * - choosing exactly one option from a short list whose choices should stay visible
 * Don't use when:
 * - choosing from a longer list that should collapse into one control: use Select
 * - choosing any number of options: use Checkbox
 *
 * @kind input
 */
export function Root(props: Part<RadioGroup.Props>) {
  return <RadioGroup {...strip(props)} className="flex flex-col items-start gap-2" />;
}

export function Item({ label, ...props }: Omit<Part<BaseRadio.Root.Props>, "children"> & { label: ReactNode }) {
  return (
    <label className="flex w-fit items-start gap-2 text-field-value text-field-ink has-data-disabled:opacity-35">
      <span className="flex h-5 shrink-0 items-center">
        <BaseRadio.Root {...strip(props)} className="flex size-4 items-center justify-center rounded-full border border-choice-outline text-choice-mark focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-field-focus data-checked:border-choice-selected data-checked:bg-choice-selected data-invalid:border-field-error">
          <BaseRadio.Indicator className="size-2 rounded-full bg-current" />
        </BaseRadio.Root>
      </span>
      {label}
    </label>
  );
}
