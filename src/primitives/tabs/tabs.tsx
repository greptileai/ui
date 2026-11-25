"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { ContextMenu } from "@base-ui/react/context-menu";
import { XIcon } from "@phosphor-icons/react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { useRef } from "react";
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

/** A row of tabs that scrolls horizontally when its labels need more room. */
export function List(props: Part<BaseTabs.List.Props>) {
  return <BaseTabs.List {...strip(props)} className="flex items-center gap-2 overflow-x-auto p-1" />;
}

type CloseAction =
  | { onClose: () => void; closeLabel: string }
  | { onClose?: undefined; closeLabel?: never };

export function Tab({ onClose, closeLabel, disabled, ...props }: Part<BaseTabs.Tab.Props> & CloseAction) {
  const tabContainer = useRef<HTMLDivElement>(null);
  const closable = Boolean(onClose && !disabled);
  const tab = (
    <BaseTabs.Tab
      {...strip(props)}
      disabled={disabled}
      className="flex min-h-8 items-center rounded-lg px-tab text-field-value whitespace-nowrap text-field-ink outline-none focus-visible:ring-1 focus-visible:ring-field-focus"
    />
  );

  return (
    <ContextMenu.Root>
      <div ref={tabContainer} className="flex shrink-0 items-stretch rounded-lg bg-tab-idle has-data-active:bg-field-surface has-data-active:shadow-surface-raised has-data-disabled:opacity-35">
        {closable ? <ContextMenu.Trigger render={tab} /> : tab}
        {onClose && (
          <BaseButton
            type="button"
            disabled={disabled}
            aria-hidden
            tabIndex={-1}
            title={closeLabel}
            onMouseDown={event => event.preventDefault()}
            onClick={onClose}
            className="flex w-6 shrink-0 items-center justify-center rounded-lg text-field-muted hover:text-field-ink"
          >
            <XIcon aria-hidden className="size-3" />
          </BaseButton>
        )}
      </div>
      {closable && (
        <ContextMenu.Portal container={tabContainer}>
          <ContextMenu.Positioner>
            <ContextMenu.Popup className="rounded-lg bg-field-surface p-1 text-field-ink shadow-surface-raised outline-none">
              <ContextMenu.Item onClick={onClose} className="rounded-sm px-2 py-1 text-field-value outline-none data-highlighted:bg-tab-idle">
                {closeLabel}
              </ContextMenu.Item>
            </ContextMenu.Popup>
          </ContextMenu.Positioner>
        </ContextMenu.Portal>
      )}
    </ContextMenu.Root>
  );
}

export function Panel(props: Part<BaseTabs.Panel.Props>) {
  return (
    <BaseTabs.Panel
      {...strip(props)}
      className="rounded-sm text-body text-field-ink outline-none focus-visible:ring-1 focus-visible:ring-field-focus"
    />
  );
}
