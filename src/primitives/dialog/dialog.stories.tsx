import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Field from "../field/field";
import * as Dialog from "./dialog";

function Example({ body, showCloseButton }: { body: string; showCloseButton?: boolean }) {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Edit project</Dialog.Trigger>
      <Dialog.Content showCloseButton={showCloseButton}>
        <Dialog.Header>
          <Dialog.Title>Edit project</Dialog.Title>
          <Dialog.Description>{body}</Dialog.Description>
        </Dialog.Header>
        <Dialog.Footer>
          {showCloseButton === false ? (
            <Dialog.Close variant="primary">Save</Dialog.Close>
          ) : (
            <Button variant="primary">Save</Button>
          )}
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Open: Story = { render: () => <Example body="The new name is shown to everyone in the workspace." /> };

export const WithoutCloseButton: Story = {
  render: () => <Example body="Save to close the dialog." showCloseButton={false} />,
};

export const LongContent: Story = {
  render: () => <Example body={"The new name is shown to everyone in the workspace. ".repeat(40)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="The new name is shown to everyone in the workspace." />,
  viewport: "mobile",
};

/** Figma's "Modal / Form": a field between the copy and the actions, submitted with Enter or the primary button. */
function FormExample() {
  const [open, setOpen] = useState(true);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger size="sm">Create project</Dialog.Trigger>
      <Dialog.Content size="sm">
        <Dialog.Header>
          <Dialog.Title>Create a project</Dialog.Title>
          <Dialog.Description>Keep related work together in one place.</Dialog.Description>
        </Dialog.Header>
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <Field.Root name="projectName">
            <Field.Label>Project name</Field.Label>
            <Field.Input defaultValue="Checkout improvements" required />
          </Field.Root>
          <Dialog.Footer>
            <Button size="sm" variant="primary" type="submit">
              Create project
            </Button>
          </Dialog.Footer>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Form: Story = { render: () => <FormExample /> };
