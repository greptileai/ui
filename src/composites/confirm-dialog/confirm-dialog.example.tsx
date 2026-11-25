"use client";

import { ConfirmDialog, Menu } from "@greptile/ui";
import { useState } from "react";

/** With its own button. */
export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  return (
    <ConfirmDialog
      trigger="Delete project"
      title='Delete "Website redesign"?'
      description="This deletes the project and its history. It can't be undone."
      confirmLabel="Delete project"
      onConfirm={onDelete}
    />
  );
}

/** Opened from a Menu item: no trigger, and `open` is controlled. */
export function ProjectMenu({ onDelete }: { onDelete: () => void }) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item tone="danger" onClick={() => setDeleting(true)}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title='Delete "Website redesign"?'
        description="This deletes the project and its history. It can't be undone."
        confirmLabel="Delete project"
        onConfirm={onDelete}
      />
    </>
  );
}
