"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { strip, type Part } from "../../part";

/**
 * Switches between a few related views of the same page or item, showing one panel at a time. Horizontal only.
 *
 * Use when:
 * - splitting an item's details into sections people move between, such as Overview, Activity, and Settings
 * - a page with a few groups of content that don't need to be seen at the same time
 *
 * Don't use when:
 * - choosing a value that's saved with a form: use Select
 * - turning one setting on or off: use Switch
 * - a list of actions to run on the page or item: use Menu
 *
 * @kind layout
 */
export function Root(props: Omit<Part<BaseTabs.Root.Props>, "orientation">) {
  return <BaseTabs.Root {...strip(props)} className="flex min-w-0 flex-col gap-4" />;
}

/** The row of tabs. It scrolls sideways when the tabs don't fit, and draws the active tab's underline. */
export function List({ children, ...props }: Part<BaseTabs.List.Props>) {
  return (
    <BaseTabs.List {...strip(props)} className="relative flex gap-4 overflow-x-auto border-b border-line">
      {children}
      <BaseTabs.Indicator className="absolute bottom-0 left-0 w-(--active-tab-width) translate-x-(--active-tab-left) border-b-2 border-ink transition-all ease-standard duration-standard" />
    </BaseTabs.List>
  );
}

export function Tab(props: Part<BaseTabs.Tab.Props>) {
  return (
    <BaseTabs.Tab
      {...strip(props)}
      className="flex h-10 shrink-0 items-center rounded-sm px-1 text-body font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-inset data-active:text-ink data-disabled:opacity-50"
    />
  );
}

export function Panel(props: Part<BaseTabs.Panel.Props>) {
  return (
    <BaseTabs.Panel
      {...strip(props)}
      className="rounded-sm text-body text-ink outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2"
    />
  );
}
