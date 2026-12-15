"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { ContextMenu } from "@base-ui/react/context-menu";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { XIcon } from "@phosphor-icons/react/ssr";
import { createContext, useContext, useRef } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import * as Menu from "../menu/menu";
import { Tooltip } from "../tooltip/tooltip";

const listSizeClasses = {
  sm: "p-0.5",
  md: "p-1",
} as const;

const tabSizeClasses = {
  sm: "h-6 px-2",
  md: "min-h-7 px-3",
} as const;

const closableTabSizeClasses = {
  sm: "h-6 pl-2 pr-7",
  md: "min-h-7 pl-3 pr-7",
} as const;

type TabsSize = keyof typeof listSizeClasses;

const TabsSizeContext = createContext<TabsSize>("md");

export type RootProps = Omit<Part<BaseTabs.Root.Props>, "orientation">;

/**
 * Switches between a few related views of the same page or item, showing one panel at a time. Horizontal only.
 *
 * Use when:
 * - splitting an item's details into sections people move between, such as Overview, Activity, and Settings
 * - a page with a few groups of content that don't need to be seen at the same time
 * - files or documents someone opens and closes, such as an editor's open files: give each Tab `onClose` and `closeLabel`
 *
 * Don't use when:
 * - changing how the same content is shown, such as List or Board: use SegmentedControl
 * - choosing a value that's saved with a form: use Select
 * - turning one setting on or off: use Switch
 * - a list of actions to run on the page or item: use Menu
 * - showing progress through named form stages: use Stepper
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return <BaseTabs.Root {...strip(props)} className="flex min-w-0 flex-col gap-4" />;
}

export type ListProps = Part<BaseTabs.List.Props> & {
  /** The rail height on one line: 28px for `sm` and 36px for `md`. @default "md" */
  size?: TabsSize;
};

/** The row of tabs in a compact rail with a sliding active pill. It scrolls sideways when the tabs don't fit. */
export function List({ size = "md", children, ...props }: ListProps) {
  return (
    <TabsSizeContext value={size}>
      <BaseTabs.List
        {...strip(props)}
        className={cx(
          "relative isolate inline-flex max-w-full items-center gap-0.5 self-start overflow-x-auto rounded-lg bg-surface-muted",
          listSizeClasses[size],
        )}
      >
        <BaseTabs.Indicator
          renderBeforeHydration
          className="tab-indicator pointer-events-none rounded-md bg-surface shadow-surface-control"
        />
        {children}
      </BaseTabs.List>
    </TabsSizeContext>
  );
}

export type TabProps = Part<BaseTabs.Tab.Props> &
  (
    | {
        /**
         * Makes the tab closable: it shows an X, and its context menu (right click, or the menu key) offers `closeLabel`.
         * Remove the tab and its panel here, and select another tab if this one was selected.
         * @default undefined
         */
        onClose: () => void;
        /**
         * Names the close action for the X's tooltip and the context menu, such as "Close task.test.ts".
         * @default undefined
         */
        closeLabel: string;
      }
    | { onClose?: undefined; closeLabel?: undefined }
  );

/** One tab. Inactive tabs sit bare in the rail; the selected one rides on the sliding active pill. */
export function Tab({ onClose, closeLabel, disabled, ...props }: TabProps) {
  const size = useContext(TabsSizeContext);
  const chipRef = useRef<HTMLDivElement>(null);
  const neighborRef = useRef<HTMLElement>(null);
  const tab = (
    <BaseTabs.Tab
      {...strip(props)}
      disabled={disabled}
      className={cx(
        "nav-leading-icon relative flex shrink-0 cursor-default items-center gap-1.5 rounded-md text-caption font-medium whitespace-nowrap text-ink-muted outline-none select-none transition-colors ease-standard duration-standard hover:not-data-disabled:text-ink data-active:text-ink data-disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
        onClose ? closableTabSizeClasses[size] : tabSizeClasses[size],
      )}
    />
  );

  if (!onClose) return tab;

  // The X is for pointers only: a tab list holds only tabs, so keyboard and screen reader users close the tab from its
  // context menu instead, and the X's Tooltip names it for the pointer users who see it. The menu leaves with the tab, so once the tab is gone it hands focus to the nearest enabled
  // tab before it (or after it, for the first tab) through Base UI's finalFocus, rather than to the removed tab.
  function closeFromMenu() {
    const enabledTab = (chip: Element | null | undefined, step: "previousElementSibling" | "nextElementSibling") => {
      for (let sibling = chip?.[step]; sibling; sibling = sibling[step]) {
        const tab = sibling.querySelector<HTMLElement>('[role="tab"]:not([data-disabled])');
        if (tab) return tab;
      }
      return null;
    };
    neighborRef.current = enabledTab(chipRef.current, "previousElementSibling") ?? enabledTab(chipRef.current, "nextElementSibling");
    onClose?.();
  }

  return (
    <ContextMenu.Root disabled={disabled}>
      <div ref={chipRef} className="group relative flex shrink-0 items-center">
        <ContextMenu.Trigger render={tab} />
        <Tooltip content={closeLabel}>
          <BaseButton
            type="button"
            disabled={disabled}
            aria-hidden
            tabIndex={-1}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClose}
            className="absolute right-1 flex size-5 shrink-0 cursor-default items-center justify-center rounded-sm text-ink-muted opacity-60 outline-none transition ease-standard duration-standard group-hover:opacity-100 group-has-data-active:opacity-100 hover:not-data-disabled:bg-surface-pressed hover:not-data-disabled:text-ink"
          >
            <XIcon aria-hidden weight="bold" className="size-3" />
          </BaseButton>
        </Tooltip>
      </div>
      <Menu.Content finalFocus={() => (chipRef.current?.isConnected ? true : neighborRef.current)}>
        <Menu.Item onClick={closeFromMenu}>{closeLabel}</Menu.Item>
      </Menu.Content>
    </ContextMenu.Root>
  );
}

export type PanelProps = Part<BaseTabs.Panel.Props>;

export function Panel(props: PanelProps) {
  return (
    <BaseTabs.Panel
      {...strip(props)}
      className="rounded-sm text-body text-ink outline-none motion-safe:animate-tab-panel-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
    />
  );
}
