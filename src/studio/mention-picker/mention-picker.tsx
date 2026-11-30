"use client";

import * as Combobox from "../../primitives/combobox/combobox";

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
 * - choosing one value for a form from a long list: use Combobox
 * - choosing one value for a form from a short list: use Select
 * - running an action on an item: use Menu
 *
 * @kind overlay
 */
export function MentionPicker({ items, onSelect, label = "Find a mention", defaultOpen = false }: MentionPickerProps) {
  return (
    <div className="w-full max-w-sm">
      <Combobox.Root
        items={items}
        autoHighlight
        defaultOpen={defaultOpen}
        value={null}
        onValueChange={(item) => {
          if (item) onSelect(item);
        }}
      >
        <Combobox.Input aria-label={label} placeholder={label} />
        <Combobox.Content>
          <Combobox.Empty>No mentions found.</Combobox.Empty>
          <Combobox.List>
            {(item: MentionOption) => (
              <Combobox.Item key={item.value} value={item}>
                <span className="flex items-center justify-between gap-2">
                  <span className="min-w-0 wrap-anywhere">{item.label}</span>
                  <span className="shrink-0 text-caption text-ink-muted">{kindLabels[item.kind]}</span>
                </span>
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
    </div>
  );
}
