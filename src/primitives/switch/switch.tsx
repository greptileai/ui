"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const trackClasses =
  "relative flex h-4 w-7 shrink-0 items-center rounded-full border-2 border-transparent bg-ink-muted/40 outline-none transition-colors ease-standard duration-standard before:absolute before:inset-x-0 before:top-1/2 before:h-6 before:-translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:bg-ink data-invalid:border-danger";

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
 * - choosing between a few options, all shown at once: use Radio
 * - choosing from a longer list: use Select
 * - filtering the list on the page from a row of filters, such as Assigned to me: use FilterChip
 * - an on/off option among other controls, such as Owners only in a table's bar: use Toggle
 * - switching between views or panels of content: use Tabs
 * - an action that runs once, such as Publish or Export: use Button
 *
 * @kind input
 */
export function Switch({ label, ...props }: SwitchProps) {
  const control = (
    <BaseSwitch.Root {...strip(props)} className={trackClasses}>
      <BaseSwitch.Thumb className="size-3 rounded-full bg-surface shadow-raised transition ease-standard duration-standard data-checked:translate-x-3 rtl:data-checked:-translate-x-3" />
    </BaseSwitch.Root>
  );
  if (label === undefined) return control;
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      {control}
      {label}
    </label>
  );
}
