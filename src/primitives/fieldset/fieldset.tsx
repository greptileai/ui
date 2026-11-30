"use client";

import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset";
import { strip, type Part } from "../../part";

export type RootProps = Part<BaseFieldset.Root.Props>;

/**
 * A group of related controls under one Legend, stacked, that can be disabled together. `disabled` disables every
 * button and native input inside it, and reaches each Field.Root, so a Switch, Checkbox or Select inside a Field.Root is
 * disabled too.
 *
 * Use when:
 * - a form section of related fields with a shared title, such as Billing details
 * - disabling a group of controls at once, such as a panel while it's sending
 *
 * Don't use when:
 * - one labelled value with its own description and error: use Field
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return <BaseFieldset.Root {...strip(props)} className="flex min-w-0 flex-col gap-4" />;
}

export type LegendProps = Part<BaseFieldset.Legend.Props>;

/** The group's title. Screen readers read it as the fieldset's name. */
export function Legend(props: LegendProps) {
  return <BaseFieldset.Legend {...strip(props)} className="text-body font-medium text-ink data-disabled:opacity-50" />;
}
