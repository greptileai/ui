"use client";

import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { strip, type Part } from "../../part";

export type RootProps = Part<BaseFieldset.Root.Props>;

/**
 * Groups related fields under one legend, and disables them together. `disabled` reaches every Field.Root inside it and
 * every button; put a Switch, Checkbox or Select inside a Field.Root so it's disabled too.
 *
 * Use when:
 * - a section of a form with a shared heading, such as Billing address or Notifications
 * - disabling a set of fields at once, such as while they save
 *
 * Don't use when:
 * - one value with its label: use Field
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return <BaseFieldset.Root {...strip(props)} className="flex min-w-0 flex-col gap-4" />;
}

export type LegendProps = Part<BaseFieldset.Legend.Props>;

/** The group's heading. Put it first inside Root; screen readers read it before each field's label. */
export function Legend(props: LegendProps) {
  return <BaseFieldset.Legend {...strip(props)} className="text-body font-semibold text-ink data-disabled:opacity-50" />;
}
