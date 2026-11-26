"use client";

import { Radio as BaseRadio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useLayoutEffect, useRef } from "react";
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
export function Root({ children, ...props }: RootProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  // Base UI's radio group has no indicator part, so the pill follows the checked item here: it's measured whenever an
  // item is checked, disabled, added or resized. Until the first measurement (server HTML, before hydration) the checked
  // item draws its own pill, so the choice shows from the first paint.
  useLayoutEffect(() => {
    const track = trackRef.current;
    const pill = pillRef.current;
    if (!track || !pill) return;

    const place = () => {
      const item = track.querySelector<HTMLElement>("[data-segment][data-checked]");
      if (!item) {
        delete track.dataset.sliding;
        return;
      }
      // Offsets, not getBoundingClientRect, so a transformed ancestor doesn't skew the position.
      let x = item.offsetLeft;
      let y = item.offsetTop;
      for (let parent = item.offsetParent; parent instanceof HTMLElement && parent !== track; parent = parent.offsetParent) {
        x += parent.offsetLeft;
        y += parent.offsetTop;
      }
      pill.style.setProperty("--segment-x", `${x}px`);
      pill.style.setProperty("--segment-y", `${y}px`);
      pill.style.setProperty("--segment-width", `${item.offsetWidth}px`);
      pill.style.setProperty("--segment-height", `${item.offsetHeight}px`);
      pill.toggleAttribute("data-disabled", item.hasAttribute("data-disabled"));
      track.dataset.sliding = "";
    };

    const sizes = new ResizeObserver(place);
    const observeSizes = () => {
      sizes.disconnect();
      sizes.observe(track);
      track.querySelectorAll("[data-segment]").forEach((item) => sizes.observe(item));
    };
    const changes = new MutationObserver((records) => {
      if (records.some((record) => record.type === "childList")) observeSizes();
      place();
    });

    observeSizes();
    place();
    changes.observe(track, { subtree: true, childList: true, attributeFilter: ["data-checked", "data-disabled"] });
    return () => {
      changes.disconnect();
      sizes.disconnect();
    };
  }, []);

  return (
    <RadioGroup
      {...strip(props)}
      ref={trackRef}
      className="relative isolate inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface p-1"
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 hidden h-(--segment-height) w-(--segment-width) translate-x-(--segment-x) translate-y-(--segment-y) rounded-md bg-surface-muted shadow-surface-control transition-all ease-standard duration-standard in-data-sliding:block data-disabled:opacity-50 motion-reduce:transition-none"
      />
      {children}
    </RadioGroup>
  );
}

export type ItemProps = Omit<Part<BaseRadio.Root.Props>, "nativeButton">;

/** One option: a word, or an icon with an `aria-label` naming the option. */
export function Item(props: ItemProps) {
  return (
    <BaseRadio.Root
      {...strip(props)}
      data-segment=""
      className="relative inline-flex h-6 cursor-default items-center justify-center gap-1 rounded-md px-2 text-micro whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-checked:text-ink data-disabled:opacity-50 not-in-data-sliding:data-checked:bg-surface-muted not-in-data-sliding:data-checked:shadow-surface-control"
    />
  );
}
