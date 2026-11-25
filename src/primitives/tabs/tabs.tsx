import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cx } from "../../cx";
import type { Part } from "../../part";

/** Horizontal only: the underline and scrolling list are styled for one row of tabs. */
function Root({ className, ...props }: Omit<Part<BaseTabs.Root.Props>, "orientation">) {
  return <BaseTabs.Root {...props} className={cx("flex min-w-0 flex-col gap-4", className)} />;
}

/** The row of tabs. It scrolls sideways when the tabs don't fit, and draws the active tab's underline. */
function List({ className, children, ...props }: Part<BaseTabs.List.Props>) {
  return (
    <BaseTabs.List {...props} className={cx("relative flex gap-4 overflow-x-auto border-b border-line", className)}>
      {children}
      <BaseTabs.Indicator className="absolute bottom-0 left-0 w-(--active-tab-width) translate-x-(--active-tab-left) border-b-2 border-ink transition-all" />
    </BaseTabs.List>
  );
}

function Tab({ className, ...props }: Part<BaseTabs.Tab.Props>) {
  return (
    <BaseTabs.Tab
      {...props}
      className={cx(
        "flex h-10 shrink-0 items-center rounded-sm px-1 text-md font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors hover:not-data-disabled:text-ink focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-inset data-active:text-ink data-disabled:opacity-50",
        className,
      )}
    />
  );
}

function Panel({ className, ...props }: Part<BaseTabs.Panel.Props>) {
  return (
    <BaseTabs.Panel
      {...props}
      className={cx(
        "rounded-sm text-md text-ink outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2",
        className,
      )}
    />
  );
}

export const Tabs = Object.freeze({ Root, List, Tab, Panel });
