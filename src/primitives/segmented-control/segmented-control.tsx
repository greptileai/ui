"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { strip, type Part } from "../../part";

/**
 * A compact, mutually exclusive view setting. Label the group with aria-label or aria-labelledby.
 *
 * Use when:
 * - changing how the same content is displayed, such as List or Board
 * Don't use when:
 * - navigating between content panels: use Tabs
 * - choosing a value that's saved as part of a form: use Select
 *
 * @kind layout
 */
export function Root(props: Part<RadioGroup.Props>) {
  return <RadioGroup {...strip(props)} className="inline-flex min-h-8 max-w-full flex-wrap items-center gap-1 rounded-segment-track bg-surface-inset p-segment-inset" />;
}

export function Item(props: Part<Radio.Root.Props>) {
  return <Radio.Root {...strip(props)} className="inline-flex min-h-control-compact items-center justify-center rounded-segment px-2 text-control-compact text-field-ink transition-colors ease-standard duration-standard focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-field-focus data-checked:bg-segment-selected data-checked:text-segment-ink data-checked:shadow-surface-control data-disabled:opacity-35" />;
}
