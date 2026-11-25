"use client";

import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { strip, type Part } from "../../part";

/** Horizontal only: the underline and scrolling list are styled for one row of tabs. */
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
