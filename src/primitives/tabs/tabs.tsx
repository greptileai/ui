"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { strip, type Part } from "../../part";

export type RootProps = Omit<Part<BaseTabs.Root.Props>, "orientation">;

/**
 * Switches between a few related views of the same page or item, showing one panel at a time. Horizontal only.
 *
 * Use when:
 * - splitting an item's details into sections people move between, such as Overview, Activity, and Settings
 * - a page with a few groups of content that don't need to be seen at the same time
 *
 * Don't use when:
 * - changing how the same content is shown, such as List or Board: use SegmentedControl
 * - choosing a value that's saved with a form: use Select
 * - turning one setting on or off: use Switch
 * - a list of actions to run on the page or item: use Menu
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return <BaseTabs.Root {...strip(props)} className="flex min-w-0 flex-col gap-4" />;
}

export type ListProps = Part<BaseTabs.List.Props>;

/** The row of tabs. It scrolls sideways when the tabs don't fit, and draws the active tab's underline. */
export function List({ children, ...props }: ListProps) {
  return (
    <BaseTabs.List {...strip(props)} className="relative flex gap-4 overflow-x-auto border-b border-line">
      {children}
      <BaseTabs.Indicator className="absolute bottom-0 left-0 w-(--active-tab-width) translate-x-(--active-tab-left) border-b-2 border-ink transition-all ease-standard duration-standard" />
    </BaseTabs.List>
  );
}

export type TabProps = Part<BaseTabs.Tab.Props>;

export function Tab(props: TabProps) {
  return (
    <BaseTabs.Tab
      {...strip(props)}
      className="flex h-10 shrink-0 items-center rounded-sm px-1 text-body font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-inset data-active:text-ink data-disabled:opacity-50"
    />
  );
}

export type PanelProps = Part<BaseTabs.Panel.Props>;

export function Panel(props: PanelProps) {
  return (
    <BaseTabs.Panel
      {...strip(props)}
      className="rounded-sm text-body text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
    />
  );
}
