"use client";

import { Combobox } from "@base-ui/react/combobox";

const kindLabels = {
  person: "Person",
  agent: "Agent",
  file: "File",
} as const;

export type MentionOption = {
  /** Identifies the option, such as "file:checkout". Unique in `items`. */
  value: string;
  /** The name shown in the list. Typing filters the list by it. */
  label: string;
  /** What the mention points to, shown after the label. */
  kind: keyof typeof kindLabels;
};

export type MentionPickerProps = {
  /** The people, agents, and files that can be mentioned. */
  items: readonly MentionOption[];
  /** Runs with the option the person picks. The app inserts the mention into its draft. */
  onSelect: (item: MentionOption) => void;
  /**
   * The search field's accessible name and placeholder.
   * @default "Find a mention"
   */
  label?: string;
  /**
   * Opens the list when the picker first renders, such as right after the person types @.
   * @default false
   */
  defaultOpen?: boolean;
};

/**
 * A keyboard-accessible picker for attaching a person, agent, or file mention.
 *
 * Use when:
 * - the conversation editor opens an @ mention picker and supplies eligible results
 * - the app inserts the selected mention into its draft
 *
 * Don't use when:
 * - choosing one value for a form from a short list: use Select
 * - running an action on an item: use Menu
 *
 * @kind overlay
 */
export function MentionPicker({ items, onSelect, label = "Find a mention", defaultOpen = false }: MentionPickerProps) {
  return (
    <Combobox.Root
      items={items}
      autoHighlight
      defaultOpen={defaultOpen}
      value={null}
      onValueChange={(item) => {
        if (item) onSelect(item);
      }}
    >
      <Combobox.Input
        aria-label={label}
        placeholder={label}
        className="h-8 w-full max-w-sm rounded-md border border-line bg-surface px-3 text-body text-ink outline-none transition-colors ease-standard duration-standard placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      />
      <Combobox.Portal>
        {/* Base UI takes sideOffset in pixels, so this repeats the space-1 token. */}
        <Combobox.Positioner sideOffset={4} align="start">
          <Combobox.Popup className="max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-md border border-line bg-surface p-2 text-body text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            <Combobox.Empty>
              <p className="px-2 py-1 text-ink-muted">No mentions found.</p>
            </Combobox.Empty>
            <Combobox.List>
              {(item: MentionOption) => (
                <Combobox.Item
                  key={item.value}
                  value={item}
                  className="flex min-h-8 cursor-default items-center justify-between gap-2 rounded-md px-2 py-1 outline-none select-none data-highlighted:bg-surface-muted"
                >
                  <span className="min-w-0 wrap-anywhere">{item.label}</span>
                  <span className="shrink-0 text-caption text-ink-muted">{kindLabels[item.kind]}</span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
