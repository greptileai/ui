"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const controlClasses =
  "flex size-4 items-center justify-center rounded-full border border-ink-muted bg-surface text-surface outline-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:border-ink data-checked:bg-ink data-invalid:border-danger";

export type RootProps = Part<RadioGroup.Props>;

/**
 * Picks exactly one of a few mutually exclusive options, all shown at once. Label the group with `aria-label` or `aria-labelledby`.
 *
 * Use when:
 * - choosing exactly one of a few options, where seeing them all side by side helps people choose
 * - a form setting with a handful of named options, such as how often to send a digest
 *
 * Don't use when:
 * - too many options to show at once, or too little room for them: use Select
 * - choosing any number of options, or a single yes/no choice: use Checkbox
 * - an on/off setting that takes effect as soon as it's flipped: use Switch
 *
 * @kind input
 */
export function Root(props: RootProps) {
  return <RadioGroup {...strip(props)} className="flex flex-col items-start gap-2" />;
}

export type ItemProps = Omit<Part<BaseRadio.Root.Props>, "children" | "nativeButton"> & {
  /** The visible label. Clicking it selects the option. */
  label: ReactNode;
};

/** One option in the group. Its `value` is what the group's `onValueChange` reports and the form submits. */
export function Item({ label, ...props }: ItemProps) {
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      <span className="flex h-5 shrink-0 items-center">
        <BaseRadio.Root {...strip(props)} className={controlClasses}>
          <BaseRadio.Indicator className="flex">
            <Dot />
          </BaseRadio.Indicator>
        </BaseRadio.Root>
      </span>
      {label}
    </label>
  );
}

function Dot() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-2">
      <circle cx="8" cy="8" r="8" />
    </svg>
  );
}
