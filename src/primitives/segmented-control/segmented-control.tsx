"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { createContext, useCallback, useContext, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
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

type IndicatorRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

type SegmentedControlContextValue = {
  size: SegmentedControlSize;
  hasIndicator: boolean;
  registerItem: (value: unknown, node: HTMLElement | null) => void;
};

const SegmentedControlContext = createContext<SegmentedControlContextValue>({
  size: "md",
  hasIndicator: false,
  registerItem: () => {},
});

export type RootProps = Part<RadioGroup.Props> & {
  /** The track height on one line: 28px for `sm` and 36px for `md`. @default "md" */
  size?: SegmentedControlSize;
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
export function Root({ size = "md", value, defaultValue, onValueChange, children, ...props }: RootProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<unknown>(defaultValue);
  const activeValue = value !== undefined ? value : uncontrolledValue;
  const groupRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef(new Map<unknown, HTMLElement>());
  const [indicator, setIndicator] = useState<IndicatorRect | null>(null);

  const measure = useCallback((current: unknown) => {
    const node = itemsRef.current.get(current);
    if (!node) {
      setIndicator(null);
      return;
    }
    const next: IndicatorRect = {
      left: node.offsetLeft,
      top: node.offsetTop,
      width: node.offsetWidth,
      height: node.offsetHeight,
    };
    setIndicator((prev) =>
      prev && prev.left === next.left && prev.top === next.top && prev.width === next.width && prev.height === next.height ? prev : next,
    );
  }, []);

  const registerItem = useCallback((itemValue: unknown, node: HTMLElement | null) => {
    if (node) itemsRef.current.set(itemValue, node);
    else itemsRef.current.delete(itemValue);
  }, []);

  useLayoutEffect(() => {
    measure(activeValue);
    const group = groupRef.current;
    if (!group || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure(activeValue));
    observer.observe(group);
    for (const node of itemsRef.current.values()) {
      observer.observe(node);
    }
    return () => observer.disconnect();
  }, [activeValue, size, children, measure]);

  return (
    <SegmentedControlContext value={{ size, hasIndicator: indicator !== null, registerItem }}>
      <RadioGroup
        {...strip(props)}
        ref={groupRef}
        value={value}
        defaultValue={defaultValue}
        onValueChange={(nextValue, eventDetails) => {
          if (value === undefined) setUncontrolledValue(nextValue);
          onValueChange?.(nextValue, eventDetails);
        }}
        className={cx(
          "relative isolate inline-flex max-w-full flex-wrap items-center gap-0.5 rounded-lg bg-surface-muted",
          sizeClasses[size],
        )}
      >
        {indicator && (
          <span
            aria-hidden
            style={
              {
                "--active-tab-left": `${indicator.left}px`,
                "--active-tab-top": `${indicator.top}px`,
                "--active-tab-width": `${indicator.width}px`,
                "--active-tab-height": `${indicator.height}px`,
              } as CSSProperties
            }
            className="tab-indicator pointer-events-none rounded-md bg-surface shadow-surface-control"
          />
        )}
        {children}
      </RadioGroup>
    </SegmentedControlContext>
  );
}

export type ItemProps = Omit<Part<BaseRadio.Root.Props>, "nativeButton">;

/** One option: a word, or an icon with an `aria-label` naming the option. */
export function Item({ value, ...props }: ItemProps) {
  const { size, hasIndicator, registerItem } = useContext(SegmentedControlContext);
  const itemRef = useCallback(
    (node: HTMLElement | null) => {
      registerItem(value, node);
    },
    [registerItem, value],
  );
  return (
    <BaseRadio.Root
      {...strip(props)}
      ref={itemRef}
      value={value}
      className={cx(
        "relative inline-flex cursor-default items-center justify-center gap-1 rounded-md text-caption font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink data-checked:text-ink data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
        itemSizeClasses[size],
        !hasIndicator && "data-checked:bg-surface data-checked:shadow-surface-control",
      )}
    />
  );
}
