"use client";

import { Separator } from "@base-ui/react/separator";
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { cx } from "../../cx";

type ResizeMeta = { rawValue: number };
type ResizeCallback = (nextValue: number, meta: ResizeMeta) => void;

export type ResizeHandleProps = {
  /** The accessible name of the pane being resized. */
  "aria-label": string;
  /** The ID of the pane whose size the separator controls. */
  "aria-controls": string;
  /** The separator's orientation: vertical changes width, horizontal changes height. @default "vertical" */
  orientation?: "vertical" | "horizontal";
  /** The edge of the controlled pane. Horizontal handles are in flow; vertical handles anchor to this edge. @default "end" */
  edge?: "start" | "end";
  /** The current pane size in pixels. */
  value: number;
  /** The smallest allowed size in pixels. */
  min: number;
  /** The largest allowed size in pixels. */
  max: number;
  /** The size to restore on Enter or double-click if onReset is not supplied. @default undefined */
  defaultValue?: number;
  /** The size change per arrow press in pixels. @default 16 */
  step?: number;
  /** Receives the bounded size and the raw size before clamping. Pointer updates are limited to one per frame. */
  onResize: ResizeCallback;
  /** Receives the final bounded and raw sizes on release, keyboard resize, or default reset. @default undefined */
  onResizeCommit?: ResizeCallback;
  /** Handles reset instead of applying defaultValue, for panes that restore an automatic size. @default undefined */
  onReset?: () => void;
  /** Reports when a pointer starts or finishes resizing. @default undefined */
  onDragStateChange?: (dragging: boolean) => void;
  /** Reports this handle's own hover, visible focus, or drag highlight, excluding the active prop. @default undefined */
  onHighlightChange?: (highlighted: boolean) => void;
  /** Highlights this rail when another handle for the same split is active. @default false */
  active?: boolean;
  /** A plain, glowing, or full-height hairline vertical rail. Has no effect on horizontal handles or dotted grips. @default "plain" */
  variant?: "plain" | "glow" | "hairline";
  /** Shows a centered dotted grip instead of a plain rail. @default false */
  showGrip?: boolean;
};

type Drag = {
  pointerId: number;
  startPosition: number;
  startValue: number;
  direction: number;
  latestValue: number;
  publishedValue: number;
  publishedBounded: number;
  frame?: number;
  onDragStateChange?: ResizeHandleProps["onDragStateChange"];
};

const verticalEdgeClasses = {
  start: "inset-y-0 -start-1",
  end: "inset-y-2 start-full",
} as const;

/**
 * A focusable separator that resizes an adjacent pane by pointer or keyboard, with optional coordinated highlighting.
 *
 * Use when:
 * - a pane can grow or shrink relative to an adjacent pane
 * - two rail segments control the same pane size and highlight together
 *
 * @kind layout
 */
export function ResizeHandle({
  "aria-label": label,
  "aria-controls": controls,
  orientation = "vertical",
  edge = "end",
  value,
  min,
  max,
  defaultValue,
  step = 16,
  onResize,
  onResizeCommit,
  onReset,
  onDragStateChange,
  onHighlightChange,
  active = false,
  variant = "plain",
  showGrip = false,
}: ResizeHandleProps) {
  const drag = useRef<Drag | null>(null);
  const highlight = useRef({
    hovered: false,
    focused: false,
    dragging: false,
    notify: undefined as ResizeHandleProps["onHighlightChange"],
  });
  const [dragging, setDragging] = useState(false);
  const [highlighted, setHighlighted] = useState(false);
  const vertical = orientation === "vertical";
  const glow = vertical && !showGrip && variant === "glow";
  const hairline = vertical && !showGrip && variant === "hairline";

  useEffect(() => () => {
    const current = drag.current;
    if (current?.frame !== undefined) cancelAnimationFrame(current.frame);
    drag.current = null;
    current?.onDragStateChange?.(false);
    const local = highlight.current;
    const notify = local.notify;
    local.hovered = local.focused = local.dragging = false;
    local.notify = undefined;
    notify?.(false);
  }, []);

  function updateHighlight(source: "hovered" | "focused" | "dragging", next: boolean) {
    const local = highlight.current;
    const previous = local.hovered || local.focused || local.dragging;
    local[source] = next;
    const nextHighlight = local.hovered || local.focused || local.dragging;
    if (previous === nextHighlight) return;
    setHighlighted(nextHighlight);
    if (nextHighlight) {
      local.notify = onHighlightChange;
      local.notify?.(true);
    } else {
      const notify = local.notify;
      local.notify = undefined;
      notify?.(false);
    }
  }

  function direction(handle: HTMLElement) {
    const backwards = vertical && getComputedStyle(handle).direction === "rtl";
    return (edge === "start" ? -1 : 1) * (backwards ? -1 : 1);
  }

  function position(event: PointerEvent<HTMLDivElement>) {
    return vertical ? event.clientX : event.clientY;
  }

  function bound(rawValue: number) {
    return Math.min(max, Math.max(min, rawValue));
  }

  function commit(rawValue: number, published?: Drag) {
    const bounded = bound(rawValue);
    if (!published || rawValue !== published.publishedValue || bounded !== published.publishedBounded) {
      onResize(bounded, { rawValue });
    }
    onResizeCommit?.(bounded, { rawValue });
  }

  function reset() {
    if (drag.current) return;
    if (onReset) onReset();
    else if (defaultValue !== undefined) commit(defaultValue);
  }

  function start(event: PointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || drag.current) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const startValue = bound(value);
    drag.current = {
      pointerId: event.pointerId,
      startPosition: position(event),
      startValue,
      direction: direction(event.currentTarget),
      latestValue: startValue,
      publishedValue: startValue,
      publishedBounded: startValue,
      onDragStateChange,
    };
    setDragging(true);
    onDragStateChange?.(true);
    updateHighlight("dragging", true);
  }

  function update(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    current.latestValue = current.startValue + (position(event) - current.startPosition) * current.direction;
    if (current.frame !== undefined) return;
    current.frame = requestAnimationFrame(() => {
      current.frame = undefined;
      const rawValue = current.latestValue;
      const bounded = bound(rawValue);
      if (current.publishedValue === rawValue && current.publishedBounded === bounded) return;
      current.publishedValue = rawValue;
      current.publishedBounded = bounded;
      onResize(bounded, { rawValue });
    });
  }

  function stop(event: PointerEvent<HTMLDivElement>, released: boolean) {
    const current = drag.current;
    if (current?.pointerId !== event.pointerId) return;
    if (current.frame !== undefined) cancelAnimationFrame(current.frame);
    drag.current = null;
    setDragging(false);
    current.onDragStateChange?.(false);
    updateHighlight("dragging", false);
    if (!released) {
      const bounded = bound(current.startValue);
      if (current.publishedValue !== current.startValue || current.publishedBounded !== bounded) {
        onResize(bounded, { rawValue: current.startValue });
      }
      return;
    }
    const rawValue = current.startValue + (position(event) - current.startPosition) * current.direction;
    if (
      rawValue !== current.startValue ||
      current.publishedValue !== current.startValue ||
      current.publishedBounded !== bound(rawValue)
    ) {
      commit(rawValue, current);
    }
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    updateHighlight("focused", event.currentTarget.matches(":focus-visible"));
    if (event.defaultPrevented || drag.current) return;
    const negative = vertical ? "ArrowLeft" : "ArrowUp";
    const positive = vertical ? "ArrowRight" : "ArrowDown";
    if (event.key === negative || event.key === positive) {
      event.preventDefault();
      const delta = (event.key === negative ? -step : step) * direction(event.currentTarget);
      commit(value + delta);
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      commit(event.key === "Home" ? min : max);
    } else if (event.key === "Enter" && (onReset || defaultValue !== undefined)) {
      event.preventDefault();
      reset();
    }
  }

  return (
    <Separator
      orientation={orientation}
      tabIndex={0}
      aria-label={label}
      aria-controls={controls}
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={bound(value)}
      data-active={active ? "" : undefined}
      data-dragging={dragging ? "" : undefined}
      data-highlighted={(glow || hairline) && (active || highlighted) ? "" : undefined}
      className={cx(
        "group z-20 grid touch-none select-none place-items-center rounded-sm",
        glow
          ? "forced-colors:focus-visible:outline-2 forced-colors:focus-visible:outline-offset-2 forced-colors:focus-visible:outline-solid"
          : "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
        vertical
          ? cx(
              "absolute w-2 cursor-col-resize",
              hairline && edge === "end" ? "inset-y-0 -end-1" : verticalEdgeClasses[edge],
            )
          : "relative h-3 w-full shrink-0 cursor-row-resize",
      )}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") updateHighlight("hovered", true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") updateHighlight("hovered", false);
      }}
      onFocus={(event) => updateHighlight("focused", event.currentTarget.matches(":focus-visible"))}
      onBlur={() => updateHighlight("focused", false)}
      onPointerDown={start}
      onPointerMove={update}
      onPointerUp={(event) => stop(event, true)}
      onPointerCancel={(event) => stop(event, false)}
      onLostPointerCapture={(event) => stop(event, false)}
      onKeyDown={keyDown}
      onDoubleClick={reset}
    >
      {showGrip ? (
        <span aria-hidden className="pointer-events-none grid grid-cols-2 gap-0_5 text-ink-muted group-hover:text-ink group-focus-visible:text-ink group-data-active:text-ink group-data-dragging:text-ink">
          <span className="size-0_5 rounded-full bg-current" />
          <span className="size-0_5 rounded-full bg-current" />
          <span className="size-0_5 rounded-full bg-current" />
          <span className="size-0_5 rounded-full bg-current" />
        </span>
      ) : glow ? (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 start-1/2 w-px -translate-x-1/2 rounded-full bg-resize-rail opacity-0 transition-resize-rail ease-standard duration-resize-rail motion-reduce:transition-none group-data-highlighted:w-0_5 group-data-highlighted:opacity-100 group-data-highlighted:shadow-resize-rail" />
      ) : hairline ? (
        <span aria-hidden className="pointer-events-none h-full w-px scale-x-resize-hairline bg-resize-hairline opacity-0 transition-opacity ease-resize-hairline duration-resize-hairline motion-reduce:transition-none group-data-highlighted:opacity-100" />
      ) : vertical ? (
        <span aria-hidden className="pointer-events-none h-full w-0_5 rounded-full bg-transparent transition-colors ease-standard duration-standard motion-reduce:transition-none group-hover:bg-ink-muted group-focus-visible:bg-ink-muted group-data-active:bg-ink-muted group-data-dragging:bg-ink-muted" />
      ) : (
        <span aria-hidden className="pointer-events-none h-px w-full bg-line transition-colors ease-standard duration-standard motion-reduce:transition-none group-hover:h-0_5 group-hover:bg-ink-muted group-focus-visible:h-0_5 group-focus-visible:bg-ink-muted group-data-active:h-0_5 group-data-active:bg-ink-muted group-data-dragging:h-0_5 group-data-dragging:bg-ink-muted" />
      )}
    </Separator>
  );
}
