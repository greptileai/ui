"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const controlClasses =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-full outline-none transition-colors ease-standard duration-standard hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50";

export type RootProps<Value = string> = Part<RadioGroup.Props<Value>> & {
  /** An optional Swatch.Add beside the options, outside the radio group's keyboard navigation. @default undefined */
  action?: ReactNode;
};

/**
 * A row of circular previews for choosing one appearance, with an optional dashed plus button for adding a custom choice. Label the group with `aria-label` or `aria-labelledby`.
 *
 * Use when:
 * - choosing a color, shape, or pattern from previews shown side by side
 * - offering presets alongside an action to add a custom option
 *
 * Don't use when:
 * - choices are better explained with visible text labels: use Radio
 *
 * @kind input
 */
export function Root<Value = string>({ action, ...props }: RootProps<Value>) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <RadioGroup {...strip(props)} className="flex flex-wrap items-center gap-2" />
      {action}
    </div>
  );
}

export type ItemProps<Value = string> = Omit<Part<BaseRadio.Root.Props<Value>>, "nativeButton"> & {
  /** The option's accessible name, such as "Sky blue" or "Cloud". */
  "aria-label": string;
  /** A runtime CSS color for the preview. @default undefined */
  color?: string;
  /** A decorative preview, such as an icon or pattern. It must not contain controls. @default undefined */
  children?: ReactNode;
};

export function Item<Value = string>({ color, children, ...props }: ItemProps<Value>) {
  return (
    <BaseRadio.Root {...strip(props)} className={cx("group", controlClasses)}>
      <span
        aria-hidden="true"
        style={{ "--swatch-color": color } as CSSProperties}
        className={cx(
          "inline-flex size-6 items-center justify-center overflow-hidden rounded-full border border-ink-muted text-ink group-data-invalid:border-danger group-data-checked:outline group-data-checked:outline-offset-1 group-data-checked:outline-ink",
          color === undefined ? "bg-surface" : "bg-(--swatch-color)",
        )}
      >
        {children}
      </span>
    </BaseRadio.Root>
  );
}

export type AddProps = Omit<Part<BaseButton.Props, "onClick">, "children" | "nativeButton" | "type"> & {
  /** The action's accessible name, such as "Add custom color". */
  "aria-label": string;
};

/** Opens the app's custom option flow without changing the selected radio. */
export function Add(props: AddProps) {
  return (
    <BaseButton {...strip(props)} type="button" className={cx(controlClasses, "text-ink-muted")}>
      <span aria-hidden="true" className="inline-flex size-6 items-center justify-center rounded-full border border-dashed border-current">
        <PlusIcon className="size-3" />
      </span>
    </BaseButton>
  );
}
