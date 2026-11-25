"use client";

import { ConfirmDialog, Menu } from "@greptile/ui";
import { useState } from "react";

type Actions = { onDuplicate: () => void; onMove: () => void; onDelete: () => void };

export function ProjectActions({ onDuplicate, onMove, onDelete }: Actions) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item onClick={onDuplicate}>Duplicate</Menu.Item>
          <Menu.Item onClick={onMove}>Move</Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="danger" onClick={() => setDeleting(true)}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title='Delete "Website redesign"?'
        confirmLabel="Delete project"
        onConfirm={onDelete}
      />
    </>
  );
}
