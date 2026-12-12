"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { PlusIcon } from "@phosphor-icons/react/ssr";
import { createContext, useContext, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const controlClasses =
  "group inline-flex size-8 shrink-0 items-center justify-center rounded-full outline-none data-disabled:opacity-50";
const circularFocusClasses =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

const DisabledContext = createContext(false);

export type RootProps<Value = string> = Part<RadioGroup.Props<Value>> & {
  /** An optional Swatch.Add beside the options, outside the radio group's keyboard navigation. @default undefined */
  action?: ReactNode;
};

/**
 * A row of circular or shaped previews for choosing one appearance, with an optional dashed plus button for adding a custom choice. Label the group with `aria-label` or `aria-labelledby`.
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
export function Root<Value = string>({ action, disabled = false, ...props }: RootProps<Value>) {
  return (
    <DisabledContext.Provider value={disabled}>
      <div className="flex flex-wrap items-center gap-2">
        <RadioGroup {...strip(props)} disabled={disabled} className="flex flex-wrap items-center gap-2" />
        {action}
      </div>
    </DisabledContext.Provider>
  );
}

export type ItemProps<Value = string> = Omit<Part<BaseRadio.Root.Props<Value>>, "nativeButton"> & {
  /** The option's accessible name, such as "Sky blue" or "Cloud". */
  "aria-label": string;
  /** A runtime CSS color for the preview. @default undefined */
  color?: string;
  /** An SVG path in a 24 × 24 viewBox, inset to leave room for a selection ring. Replaces the circular frame. @default undefined */
  shape?: string;
  /** Decorative content, such as an icon, pattern, or (with shape) additional SVG detail. No controls. @default undefined */
  children?: ReactNode;
};

export function Item<Value = string>({ color, shape, children, ...props }: ItemProps<Value>) {
  if (shape) {
    return (
      <BaseRadio.Root {...strip(props)} className={controlClasses}>
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-7 overflow-visible"
          style={{ "--swatch-color": color } as CSSProperties}
        >
          <path
            d={shape}
            fill="none"
            strokeWidth={6}
            strokeLinejoin="round"
            className="stroke-transparent group-focus-visible:stroke-focus"
          />
          <path
            d={shape}
            fill="none"
            strokeWidth={4}
            strokeLinejoin="round"
            className="stroke-transparent group-focus-visible:stroke-surface"
          />
          <path
            d={shape}
            fill="none"
            strokeWidth={3}
            strokeLinejoin="round"
            className="stroke-transparent group-data-checked:stroke-ink"
          />
          <path
            d={shape}
            fill="none"
            strokeWidth={2}
            strokeLinejoin="round"
            className="stroke-transparent group-data-checked:stroke-surface"
          />
          <path
            d={shape}
            className={cx("stroke-ink-muted group-data-invalid:stroke-danger", color === undefined ? "fill-surface-pressed" : "fill-(--swatch-color)")}
          />
          {children}
          <path
            d={shape}
            className="fill-transparent transition-colors ease-standard duration-standard group-hover:group-not-data-disabled:fill-ink/15 group-active:group-not-data-disabled:fill-ink/25"
          />
        </svg>
      </BaseRadio.Root>
    );
  }

  return (
    <BaseRadio.Root {...strip(props)} className={cx(controlClasses, circularFocusClasses)}>
      <span
        aria-hidden="true"
        style={{ "--swatch-color": color } as CSSProperties}
        className={cx(
          "relative inline-flex size-6 items-center justify-center overflow-hidden rounded-full border border-ink-muted text-ink group-data-invalid:border-danger group-data-checked:outline group-data-checked:outline-offset-1 group-data-checked:outline-ink after:pointer-events-none after:absolute after:inset-0 after:transition-colors after:ease-standard after:duration-standard group-hover:group-not-data-disabled:after:bg-ink/15 group-active:group-not-data-disabled:after:bg-ink/25",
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
export function Add({ disabled, ...props }: AddProps) {
  const groupDisabled = useContext(DisabledContext);

  return (
    <BaseButton {...strip(props)} type="button" disabled={groupDisabled || disabled} className={cx(controlClasses, circularFocusClasses, "text-ink-muted")}>
      <span
        aria-hidden="true"
        className="inline-flex size-6 items-center justify-center rounded-full border border-dashed border-current bg-clip-padding transition-colors ease-standard duration-standard group-hover:group-not-data-disabled:bg-surface-muted group-active:group-not-data-disabled:bg-surface-pressed"
      >
        <PlusIcon className="size-3" />
      </span>
    </BaseButton>
  );
}
