"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { createContext, useContext } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const sizeClasses = {
  sm: "p-0.5",
  md: "p-1",
} as const;

const itemSizeClasses = {
  sm: "h-6 px-2",
  md: "min-h-7 px-3",
} as const;

type SegmentedControlSize = keyof typeof sizeClasses;

const SegmentedControlContext = createContext<{ size: SegmentedControlSize; disabled: boolean }>({
  size: "md",
  disabled: false,
});

export type RootProps = Omit<Part<BaseTabs.Root.Props>, "orientation"> & {
  /** The track height on one line: 28px for `sm` and 36px for `md`. @default "md" */
  size?: SegmentedControlSize;
  /** Disables every option in the control. @default false */
  disabled?: boolean;
};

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
export function Root({
  size = "md",
  disabled = false,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: RootProps) {
  return (
    <SegmentedControlContext value={{ size, disabled }}>
      <BaseTabs.Root {...strip(props)} className="inline-flex max-w-full">
        <BaseTabs.List
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          className={cx(
            "relative isolate inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface-muted",
            sizeClasses[size],
          )}
        >
          <BaseTabs.Indicator
            renderBeforeHydration
            className="tab-indicator pointer-events-none rounded-md bg-surface shadow-surface-control"
          />
          {children}
        </BaseTabs.List>
      </BaseTabs.Root>
    </SegmentedControlContext>
  );
}

export type ItemProps = Part<BaseTabs.Tab.Props>;

/** One option: a word, or an icon with an `aria-label` naming the option. */
export function Item({ disabled, ...props }: ItemProps) {
  const ctx = useContext(SegmentedControlContext);
  return (
    <BaseTabs.Tab
      {...strip(props)}
      disabled={disabled || ctx.disabled}
      className={cx(
        "relative inline-flex cursor-default items-center justify-center gap-1 rounded-md text-caption font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink data-active:text-ink data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
        itemSizeClasses[ctx.size],
      )}
    />
  );
}
