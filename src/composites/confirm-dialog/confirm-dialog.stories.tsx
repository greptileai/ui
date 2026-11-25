import { useState } from "react";
import * as Alert from "../../primitives/alert/alert";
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

export const FromMenu: Story = { render: () => <MenuExample /> };

const prompts = {
  delete: ["Delete this task?", "Delete"],
  leave: ["Leave without saving?", "Leave"],
  stop: ["Stop the current work?", "Stop task"],
};

function StudioConfirmation({ dark = false, action = "delete" }: { dark?: boolean; action?: keyof typeof prompts }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [confirmed, setConfirmed] = useState(false);
  const [title, confirmLabel] = prompts[action];
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen p-4 scheme-dark" : "min-h-screen p-4 scheme-light"}>
      {container && <ConfirmDialog defaultOpen portalContainer={container} trigger={confirmLabel} title={title} description="This affects this task only. Review before continuing." confirmLabel={confirmLabel} onConfirm={() => setConfirmed(true)} />}
      {confirmed && <Alert.Root tone="success" live>{confirmLabel} confirmed</Alert.Root>}
    </section>
  );
}

export const Studio: Story = { render: () => <StudioConfirmation /> };
export const StudioDark: Story = { render: () => <StudioConfirmation dark /> };
export const Leave: Story = { render: () => <StudioConfirmation action="leave" /> };
export const Stop: Story = { render: () => <StudioConfirmation action="stop" /> };
