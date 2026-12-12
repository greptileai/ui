import { useState } from "react";
import * as Menu from "../../primitives/menu/menu";
import type { Story } from "../../stories";
import { ConfirmDialog } from "./confirm-dialog";

function Example({ name }: { name: string }) {
  return (
    <ConfirmDialog
      defaultOpen
      trigger="Delete project"
      title={`Delete "${name}"?`}
      description="This deletes the project and its history. It can't be undone."
      confirmLabel="Delete project"
      onConfirm={() => {}}
    />
  );
}

export const Open: Story = { render: () => <Example name="Website redesign" /> };

export const LongContent: Story = {
  render: () => <Example name={"Quarterly planning for the platform infrastructure migration ".repeat(4)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example name="Website redesign" />,
  viewport: "mobile",
};

export const DefaultTone: Story = {
  render: () => (
    <ConfirmDialog
      defaultOpen
      tone="default"
      trigger="Publish"
      title='Publish "Website redesign"?'
      description="Everyone in the workspace will see it. You can't unpublish it."
      confirmLabel="Publish project"
      onConfirm={() => {}}
    />
  ),
};

function MenuExample() {
  const [deleting, setDeleting] = useState(false);
  const [deleted, setDeleted] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger>Actions</Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Duplicate</Menu.Item>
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
        description="This deletes the project and its history. It can't be undone."
        confirmLabel="Delete project"
        onConfirm={() => setDeleted(true)}
      />
      {deleted && <output>Project deleted.</output>}
    </>
  );
}

export const FromMenu: Story = {
  render: () => <MenuExample />,
  play: async (page) => {
    await page.getByRole("button", { name: "Actions" }).click();
    await page.getByRole("menuitem", { name: "Delete", exact: true }).click();
    const dialog = page.getByRole("alertdialog");
    await dialog.getByRole("button", { name: "Close", exact: true }).click();
    await dialog.waitFor({ state: "hidden" });
    if (await page.getByRole("status").count()) {
      throw new Error("Closing ConfirmDialog called onConfirm");
    }
  },
};

/** Leaving with unsaved changes, one of the Studio confirmation prompts. */
export const Leave: Story = {
  render: () => (
    <ConfirmDialog
      defaultOpen
      trigger="Leave"
      title="Leave without saving?"
      description="Your changes to this task will be lost."
      confirmLabel="Leave without saving"
      onConfirm={() => {}}
    />
  ),
};

/** Stopping work that's running, one of the Studio confirmation prompts. */
export const Stop: Story = {
  render: () => (
    <ConfirmDialog
      defaultOpen
      trigger="Stop task"
      title="Stop the current work?"
      description="The task stops where it is."
      confirmLabel="Stop task"
      onConfirm={() => {}}
    />
  ),
};
