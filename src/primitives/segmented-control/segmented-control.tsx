"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { strip, type Part } from "../../part";

export type RootProps = Part<RadioGroup.Props>;

/**
 * Picks one of a few short options shown side by side in a compact track, taking effect as soon as it's picked. Label the group with `aria-label` or `aria-labelledby`.
 *
 * Use when:
 * - changing how the content on screen is shown, such as List or Board, or a chart's Day, Week or Month
 * - two to five options short enough for a toolbar or a panel header: a word each, or an icon with an `aria-label`
 *
 * Don't use when:
 * - moving between sections of content, such as Overview, Activity and Settings: use Tabs
 * - a choice that's saved when a form is submitted, or too many options for one row: use Select
 * - turning one setting on or off: use Switch
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return (
    <RadioGroup
      {...strip(props)}
      className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1"
    />
  );
}

export type ItemProps = Omit<Part<BaseRadio.Root.Props>, "nativeButton">;

/** One option: a word, or an icon with an `aria-label` naming the option. */
export function Item(props: ItemProps) {
  return (
    <BaseRadio.Root
      {...strip(props)}
      className="inline-flex h-6 cursor-default items-center justify-center gap-1 rounded-md px-2 text-micro whitespace-nowrap text-ink-muted outline-none select-none transition ease-standard duration-standard motion-reduce:transition-none hover:not-data-disabled:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:text-ink data-checked:bg-surface data-checked:shadow-surface-control data-disabled:opacity-50"
    />
  );
}
