"use client";

import { ScrollArea as BaseScrollArea } from "@base-ui/react/scroll-area";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const rootClasses = {
  vertical: "relative flex min-h-0 min-w-0 flex-auto flex-col",
  horizontal: "relative min-w-0 max-w-full",
  both: "relative flex min-h-0 min-w-0 flex-auto flex-col",
} as const;

const viewportClasses = {
  vertical:
    "min-h-0 min-w-0 flex-auto overscroll-none outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
  horizontal:
    "w-full max-w-full overscroll-x-contain outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
  both: "min-h-0 min-w-0 flex-auto overscroll-none outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
} as const;

const fadeClasses = {
  vertical: "scroll-fade-y",
  horizontal: "scroll-fade-x",
  both: "scroll-fade-both",
} as const;

const scrollbarBaseClasses =
  "pointer-events-none flex rounded-full bg-transparent opacity-0 transition-opacity ease-standard duration-standard data-hovering:pointer-events-auto data-hovering:opacity-100 data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0";

const thumbClasses =
  "rounded-full bg-ink-muted/40 transition-colors ease-standard duration-standard hover:bg-ink-muted/70";

export type ScrollAreaProps = Part<BaseScrollArea.Root.Props> & {
  /**
   * Which axes scroll: `vertical` (default) scrolls up and down inside a flex or bounded container, `horizontal`
   * scrolls a strip sideways, and `both` scrolls in both directions.
   * @default "vertical"
   */
  orientation?: keyof typeof rootClasses;
  /**
   * Whether a floating overlay thumb appears while hovering or scrolling. Set to `false` for strips or lists that
   * scroll by wheel, touch, or keyboard without showing a scrollbar.
   * @default true
   */
  scrollbar?: boolean;
  /**
   * Softly fades clipped edges when content overflows past them.
   * @default false
   */
  fadeEdges?: boolean;
};

/**
 * A scroll container whose scrollbar floats over its content instead of reserving layout space, fading in only while
 * hovered or scrolling.
 *
 * Use when:
 * - a list, sidebar, panel, or horizontal strip can overflow and must not shift layout or draw a track box
 * - a horizontal strip should scroll by wheel, touch, or keyboard with its scrollbar hidden (`scrollbar={false}`)
 *
 * @kind layout
 */
export function ScrollArea({
  children,
  orientation = "vertical",
  scrollbar = true,
  fadeEdges = false,
  ...props
}: ScrollAreaProps) {
  const showVertical = scrollbar && (orientation === "vertical" || orientation === "both");
  const showHorizontal = scrollbar && (orientation === "horizontal" || orientation === "both");

  return (
    <BaseScrollArea.Root {...strip(props)} data-scroll-area="" className={rootClasses[orientation]}>
      <BaseScrollArea.Viewport
        data-scroll-area-viewport=""
        className={cx(viewportClasses[orientation], fadeEdges && fadeClasses[orientation])}
      >
        {fadeEdges ? <BaseScrollArea.Content>{children}</BaseScrollArea.Content> : children}
      </BaseScrollArea.Viewport>
      {showVertical && (
        <BaseScrollArea.Scrollbar orientation="vertical" className={cx(scrollbarBaseClasses, "w-2 p-0.5")}>
          <BaseScrollArea.Thumb className={cx(thumbClasses, "w-full")} />
        </BaseScrollArea.Scrollbar>
      )}
      {showHorizontal && (
        <BaseScrollArea.Scrollbar orientation="horizontal" className={cx(scrollbarBaseClasses, "h-2 p-0.5")}>
          <BaseScrollArea.Thumb className={cx(thumbClasses, "h-full")} />
        </BaseScrollArea.Scrollbar>
      )}
      {showVertical && showHorizontal && <BaseScrollArea.Corner />}
    </BaseScrollArea.Root>
  );
}
