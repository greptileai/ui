"use client";

import { AlertDialog, Field } from "@greptile/ui";
import { useState } from "react";

/** Typing the name to confirm, which ConfirmDialog doesn't do. */
export function DeleteWorkspace({ name, onDelete }: { name: string; onDelete: () => void }) {
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger variant="danger">Delete workspace</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Header>
          <AlertDialog.Title>Delete "{name}"?</AlertDialog.Title>
          <AlertDialog.Description>This deletes every project in the workspace. It can't be undone.</AlertDialog.Description>
        </AlertDialog.Header>
        <Field.Root>
          <Field.Label>Type the workspace's name to confirm</Field.Label>
          <Field.Input value={typed} onValueChange={setTyped} />
        </Field.Root>
        <AlertDialog.Footer>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Close variant="danger" disabled={typed !== name} onClick={onDelete}>
            Delete workspace
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
