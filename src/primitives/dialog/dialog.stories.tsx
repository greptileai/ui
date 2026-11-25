import { FolderSimpleIcon, KanbanIcon } from "@phosphor-icons/react";
import { useState } from "react";
import * as Field from "../field/field";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Dialog from "./dialog";

function Example({ body }: { body: string }) {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Edit project</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Edit project</Dialog.Title>
        <Dialog.Description>{body}</Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button variant="primary">Save</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Open: Story = { render: () => <Example body="The new name is shown to everyone in the workspace." /> };

export const LongContent: Story = {
  render: () => <Example body={"The new name is shown to everyone in the workspace. ".repeat(40)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="The new name is shown to everyone in the workspace." />,
  viewport: "mobile",
};

function StudioDialog({ dark = false, form = false, header }: { dark?: boolean; form?: boolean; header?: "icon" | "media" }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  const [open, setOpen] = useState(true);
  const [created, setCreated] = useState(false);
  const copy = (
    <>
      <Dialog.Title>Create a project</Dialog.Title>
      <Dialog.Description>Keep related work together in one place.</Dialog.Description>
    </>
  );
  const media = header === "media" ? (
    <figure className="grid min-h-16 w-full justify-items-center gap-2 bg-field-line p-4 text-field-ink">
      <KanbanIcon aria-hidden className="size-8" />
      <figcaption className="text-field-message text-field-muted">Project board preview</figcaption>
    </figure>
  ) : undefined;
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen p-4 scheme-dark" : "min-h-screen p-4 scheme-light"}>
      {container && (
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger size="sm">Create project</Dialog.Trigger>
          <Dialog.Content size="sm" portalContainer={container}>
            {header ? <Dialog.Header icon={<FolderSimpleIcon className="size-4" />} media={media}>{copy}</Dialog.Header> : copy}
            {form ? (
              <form className="grid gap-3" onSubmit={event => { event.preventDefault(); setCreated(true); setOpen(false); }}>
                <Field.Root name="projectName">
                  <Field.Label>Project name</Field.Label>
                  <Field.Input defaultValue="Checkout improvements" required />
                </Field.Root>
                <Dialog.Footer>
                  <Dialog.Close size="sm" type="button">Cancel</Dialog.Close>
                  <Button size="sm" variant="primary" type="submit">Create project</Button>
                </Dialog.Footer>
              </form>
            ) : (
              <Dialog.Footer>
                <Dialog.Close size="sm">Cancel</Dialog.Close>
                <Dialog.Close size="sm" variant="primary" onClick={() => setCreated(true)}>Create project</Dialog.Close>
              </Dialog.Footer>
            )}
          </Dialog.Content>
        </Dialog.Root>
      )}
      {created && <output className="block text-field-message text-field-ink">Project created</output>}
    </section>
  );
}

export const Studio: Story = { render: () => <StudioDialog /> };
export const StudioDark: Story = { render: () => <StudioDialog dark /> };
export const Form: Story = { render: () => <StudioDialog form /> };
export const FormDark: Story = { render: () => <StudioDialog form dark /> };
export const LeadingIcon: Story = { render: () => <StudioDialog header="icon" /> };
export const Media: Story = { render: () => <StudioDialog header="media" /> };
export const MediaDark: Story = { render: () => <StudioDialog header="media" dark /> };
