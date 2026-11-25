"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const trackClasses =
  "flex h-5 w-switch-track shrink-0 items-center rounded-full border-2 border-transparent bg-switch-off outline-none transition-colors ease-standard duration-standard focus-visible:ring-1 focus-visible:ring-field-focus data-checked:bg-switch-on data-invalid:border-field-error";

export type SwitchProps = Omit<Part<BaseSwitch.Root.Props, "onBlur">, "children"> & {
  /**
   * The visible label. Clicking it flips the switch. Leave it out only inside a horizontal Field, whose Label names the
   * switch.
   * @default undefined
   */
  label?: ReactNode;
};

/**
 * Turns a setting on or off, taking effect as soon as it's flipped. Save the new value in `onCheckedChange`.
 *
 * Use when:
 * - a preference or feature that applies immediately, such as email notifications
 * - a settings page that saves each change on its own, with no Save button
 *
 * Don't use when:
 * - a yes/no choice that's applied only when a form is submitted: use Checkbox
 * - choosing between more than two options: use Select
 * - switching between views or panels of content: use Tabs
 * - an action that runs once, such as Publish or Export: use Button
 *
 * @kind input
 */
export function Switch({ label, ...props }: SwitchProps) {
  const control = (
    <BaseSwitch.Root {...strip(props)} className={trackClasses}>
      <BaseSwitch.Thumb className="size-4 rounded-full bg-switch-thumb transition ease-standard duration-standard data-checked:translate-x-4 rtl:data-checked:-translate-x-4" />
    </BaseSwitch.Root>
  );
  if (label === undefined) return control;
  return (
    <label className="flex w-fit items-start gap-2 text-field-value text-field-ink has-data-disabled:opacity-35">
      {control}
      {label}
    </label>
  );
}
