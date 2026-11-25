"use client";

import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { useState } from "react";

type Command = { id: string; label: string; run: () => void };
export type CommandPaletteProps = {
  commands: readonly Command[];
  triggerLabel?: string;
  defaultOpen?: boolean;
  defaultQuery?: string;
  portalContainer?: Dialog.Portal.Props["container"];
};

/**
 * A dialog for finding and running workspace commands with a search field.
 *
 * Use when:
 * - people need to search across actions and destinations from one place
 * - keyboard users should be able to browse results and run a command
 * Don't use when:
 * - showing actions scoped to one row or record: use Menu
 *
 * @kind overlay
 */
export function CommandPalette({ commands, triggerLabel = "Jump to anything", defaultOpen = false, defaultQuery = "", portalContainer }: CommandPaletteProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="inline-flex min-h-control-compact items-center rounded-md px-2 text-field-value text-field-ink outline-none focus-visible:ring-1 focus-visible:ring-field-focus">{triggerLabel}</Dialog.Trigger>
      <Dialog.Portal container={portalContainer}>
        <Dialog.Backdrop className="fixed inset-0 bg-scrim" />
        <Dialog.Viewport className="fixed inset-0 flex items-start justify-center overflow-y-auto px-4 py-8">
          <Dialog.Popup className="flex w-full max-w-sm flex-col gap-3 rounded-command-palette bg-field-surface px-4 py-3 text-field-ink shadow-surface-raised outline-none">
            <Dialog.Title className="text-caption font-medium">{triggerLabel}</Dialog.Title>
            <Autocomplete.Root inline open items={commands} itemToStringValue={(command: Command) => command.label} defaultValue={defaultQuery} autoHighlight="always">
              <Autocomplete.Input aria-label="Search commands" placeholder="Search tasks, files, and actions…" className="min-h-10 w-full rounded-field border border-field-line bg-field-surface px-3 text-field-value text-field-ink outline-none placeholder:text-field-muted focus:border-field-focus" />
              <Autocomplete.Empty className="text-field-value text-field-muted">No matching results</Autocomplete.Empty>
              <Autocomplete.List className="max-h-command-results overflow-y-auto">
                {(command: Command) => (
                  <Autocomplete.Item key={command.id} value={command} onClick={() => { setOpen(false); command.run(); }} className="flex min-h-8 items-center rounded-sm px-2 py-1 text-field-value outline-none data-highlighted:bg-command-highlight">
                    {command.label}
                  </Autocomplete.Item>
                )}
              </Autocomplete.List>
              <div aria-hidden className="flex justify-between gap-2 text-field-message text-field-muted"><span>↑ ↓ navigate</span><span>Enter open</span></div>
            </Autocomplete.Root>
            <Dialog.Close className="sr-only">Close command palette</Dialog.Close>
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
