"use client";

import { Checkbox as BaseCheckbox } from "@base-ui/react/checkbox";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const boxClasses =
  "flex size-4 items-center justify-center rounded-sm border border-ink-muted bg-surface text-on-primary outline-none transition-colors ease-standard duration-standard focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-checked:border-primary data-checked:bg-primary data-invalid:border-danger";

export type CheckboxProps = Omit<Part<BaseCheckbox.Root.Props>, "children" | "indeterminate" | "parent"> & {
  /** The visible label. Clicking it toggles the checkbox. */
  label: ReactNode;
};

export function Checkbox({ label, ...props }: CheckboxProps) {
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      {/* As tall as one line of text, so the box lines up with the first line of a wrapping label. */}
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
