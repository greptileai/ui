"use client";

import { ConfirmDialog, Menu } from "@greptile/ui";
import { useState } from "react";

type Actions = {
  onDuplicate: () => void;
  folders: readonly { id: string; name: string }[];
  onMove: (folderId: string) => void;
  onDelete: () => void;
};

export function ProjectActions({ onDuplicate, folders, onMove, onDelete }: Actions) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item onClick={onDuplicate}>Duplicate</Menu.Item>
          <Menu.FilterProvider>
            <Menu.SubmenuRoot>
              <Menu.SubmenuTrigger>Move to</Menu.SubmenuTrigger>
              <Menu.Content side="inline-end">
                <Menu.Input aria-label="Find a folder" placeholder="Find a folder" />
                <Menu.Empty>No folders found.</Menu.Empty>
                <Menu.List>
                  {folders.map(({ id, name }) => (
                    <Menu.Item key={id} onClick={() => onMove(id)}>
                      {name}
                    </Menu.Item>
                  ))}
                </Menu.List>
              </Menu.Content>
            </Menu.SubmenuRoot>
          </Menu.FilterProvider>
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
