import { useState } from "react";
import * as Menu from "../../primitives/menu/menu";
import type { Meta, Story } from "../../stories";
import { ConfirmDialog } from "./confirm-dialog";

export default { title: "ConfirmDialog", component: ConfirmDialog } satisfies Meta;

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
  parameters: { viewport: { defaultViewport: "mobile" } },
};

/** `tone="default"`: irreversible, but nothing is destroyed. */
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
        onConfirm={() => {}}
      />
    </>
  );
}

/** Controlled, with no trigger, opened from a Menu item. See it open with `--click Actions --click Delete`. */
export const FromMenu: Story = { render: () => <MenuExample /> };
