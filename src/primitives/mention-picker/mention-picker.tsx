"use client";

import { Combobox } from "@base-ui/react/combobox";
import { useRef } from "react";

export type MentionOption = {
  value: string;
  label: string;
  kind: "person" | "agent" | "file";
};

export type MentionPickerProps = {
  items: readonly MentionOption[];
  onSelect: (item: MentionOption) => void;
  label?: string;
  defaultOpen?: boolean;
};

/**
 * A keyboard-accessible picker for attaching a person, agent, or file mention.
 *
 * Use when:
 * - the conversation editor opens an @ mention picker and supplies eligible results
 * - the app inserts the selected mention into its draft
 *
 * @kind layout
 */
export function MentionPicker({ items, onSelect, label = "Find a mention", defaultOpen = false }: MentionPickerProps) {
  const container = useRef<HTMLDivElement>(null);
  return (
    <div ref={container} className="w-full max-w-sm">
      <Combobox.Root
        items={items}
        autoHighlight
        defaultOpen={defaultOpen}
        value={null}
        onValueChange={item => { if (item) onSelect(item); }}
      >
        <Combobox.Input aria-label={label} placeholder={label}
          className="min-h-8 w-full rounded-md border border-line bg-surface px-2 text-body text-ink placeholder:text-ink-muted outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        />
        <Combobox.Portal container={container}>
          <Combobox.Positioner sideOffset={4} align="start">
            <Combobox.Popup className="z-10 w-(--anchor-width) rounded-lg border border-line bg-surface p-1 text-body text-ink shadow-overlay">
              <Combobox.Empty className="px-2 py-1 text-ink-muted">No mentions found.</Combobox.Empty>
              <Combobox.List className="max-h-(--available-height) overflow-auto">
                {(item: MentionOption) => (
                  <Combobox.Item key={item.value} value={item}
                    className="flex min-h-8 cursor-default items-center justify-between gap-2 rounded-md px-2 data-highlighted:bg-surface-muted"
                  >
                    <span className="min-w-0 wrap-anywhere">{item.label}</span>
                    <span className="text-caption text-ink-muted">{item.kind}</span>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  );
}
