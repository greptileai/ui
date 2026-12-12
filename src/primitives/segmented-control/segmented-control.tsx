"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useLayoutEffect, useRef, useState } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const sizeClasses = {
  sm: "p-0.5",
  md: "p-1",
} as const;

export type RootProps = Part<RadioGroup.Props> & {
  /** The track height on one line: 28px for `sm` and 32px for `md`. @default "md" */
  size?: keyof typeof sizeClasses;
};

/**
 * Picks one of a few short options shown side by side in a compact track, taking effect as soon as it's picked. Label the group with `aria-label` or `aria-labelledby`.
 *
 * Use when:
 * - changing how the content on screen is shown, such as List or Board, or a chart's Day, Week or Month
 * - two to five options short enough for a toolbar or a panel header: a word each, or an icon with an `aria-label`
 *
 * Don't use when:
 * - choosing an appearance from circular previews: use Swatch
 * - moving between sections of content, such as Overview, Activity and Settings: use Tabs
 * - a choice that's saved when a form is submitted, or too many options for one row: use Select
 * - turning one setting on or off: use Switch
 *
 * @kind layout
 */
export function Root({ size = "md", children, value, defaultValue, onValueChange, ...props }: RootProps) {
  const indicator = useRef<HTMLSpanElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState(() => defaultValue);
  const selected = value === undefined ? uncontrolledValue : value;
  const [previousSelected, setPreviousSelected] = useState(() => selected);
  const [animating, setAnimating] = useState(false);

  if (!Object.is(previousSelected, selected)) {
    setPreviousSelected(() => selected);
    setAnimating(true);
  }

  useLayoutEffect(() => {
    if (animating && !indicator.current?.getAnimations().length) setAnimating(false);
  }, [animating, selected]);

  function finishAnimation(event: React.TransitionEvent<HTMLSpanElement>) {
    if (!event.currentTarget.getAnimations().length) setAnimating(false);
  }

  return (
    <RadioGroup
      {...strip(props)}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next, details) => {
        onValueChange?.(next, details);
        if (value === undefined && !details.isCanceled) setUncontrolledValue(() => next);
      }}
      className={cx("segmented-track relative isolate inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-lg bg-surface-muted", sizeClasses[size])}
    >
      {children}
      <span
        ref={indicator}
        aria-hidden="true"
        data-animating={animating || undefined}
        onTransitionEnd={finishAnimation}
        onTransitionCancel={finishAnimation}
        className="segmented-pill pointer-events-none absolute -z-1 rounded-md bg-surface shadow-surface-control transition-none ease-standard duration-standard motion-safe:data-animating:transition-segmented-pill"
      />
    </RadioGroup>
  );
}

export type ItemProps = Omit<Part<BaseRadio.Root.Props>, "nativeButton">;

/** One option: a word, or an icon with an `aria-label` naming the option. */
export function Item(props: ItemProps) {
  return (
    <BaseRadio.Root
      {...strip(props)}
      className="segmented-item inline-flex h-6 cursor-default items-center justify-center gap-1 rounded-md px-2 text-caption font-medium whitespace-nowrap text-ink-muted outline-none select-none transition ease-standard duration-standard motion-reduce:transition-none hover:not-data-disabled:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:text-ink data-disabled:opacity-50"
    />
  );
}
