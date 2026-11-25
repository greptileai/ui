"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useLayoutEffect, useRef } from "react";
import { strip, type Part } from "../../part";

/**
 * A compact, mutually exclusive view setting. Label the group with aria-label or aria-labelledby.
 *
 * Use when:
 * - changing how the same content is displayed, such as List or Board
 * - using icons for familiar view choices: give each icon-only Item an aria-label
 * Don't use when:
 * - navigating between content panels: use Tabs
 * - choosing a value that's saved as part of a form: use Select
 *
 * @kind layout
 */
export function Root({ children, ...props }: Part<RadioGroup.Props>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const track = trackRef.current;
    const indicator = indicatorRef.current;
    if (!track || !indicator) return;

    const placeIndicator = () => {
      const item = track.querySelector<HTMLElement>("[data-segment-item][data-checked]");
      if (!item) {
        indicator.hidden = true;
        return;
      }

      // Measure in layout coordinates so an ancestor's transform affects both layers equally.
      let x = item.offsetLeft;
      let y = item.offsetTop;
      for (let parent = item.offsetParent; parent instanceof HTMLElement && parent !== track; parent = parent.offsetParent) {
        x += parent.offsetLeft;
        y += parent.offsetTop;
      }
      indicator.style.setProperty("--segment-x", `${x}px`);
      indicator.style.setProperty("--segment-y", `${y}px`);
      indicator.style.setProperty("--segment-width", `${item.offsetWidth}px`);
      indicator.style.setProperty("--segment-height", `${item.offsetHeight}px`);
      indicator.toggleAttribute("data-disabled", item.hasAttribute("data-disabled"));
      indicator.hidden = false;
    };

    const resize = new ResizeObserver(placeIndicator);
    const observeSizes = () => {
      resize.disconnect();
      resize.observe(track);
      track.querySelectorAll("[data-segment-item]").forEach(item => resize.observe(item));
    };

    const changes = new MutationObserver(records => {
      if (records.some(record => record.type === "childList")) observeSizes();
      placeIndicator();
    });
    observeSizes();
    placeIndicator();
    track.dataset.segmentPositioned = "";
    changes.observe(track, { subtree: true, childList: true, attributeFilter: ["data-checked", "data-disabled"] });

    return () => {
      changes.disconnect();
      resize.disconnect();
    };
  }, []);

  return (
    <RadioGroup {...strip(props)} ref={trackRef} className="segment-track relative isolate inline-flex min-h-8 max-w-full flex-wrap items-center gap-1 rounded-segment-track bg-surface-inset p-segment-inset">
      <span ref={indicatorRef} aria-hidden hidden className="segment-indicator pointer-events-none absolute top-0 left-0 rounded-segment bg-segment-selected shadow-surface-control data-disabled:opacity-35" />
      {children}
    </RadioGroup>
  );
}

export function Item(props: Part<Radio.Root.Props>) {
  return <Radio.Root {...strip(props)} data-segment-item="" className="relative inline-flex min-h-control-compact items-center justify-center rounded-segment px-2 text-control-compact text-field-ink transition-colors ease-standard duration-standard focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-field-focus data-checked:text-segment-ink data-disabled:opacity-35" />;
}
