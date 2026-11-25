import type { Contract } from "../../contract";

export default {
  name: "Dialog",
  kind: "overlay",
  purpose: "A focused task in a centered window that blocks the page until it's done or dismissed.",
  useWhen: [
    "creating or editing one record with a short form",
    "a choice that needs more than a sentence of explanation",
  ],
  avoidWhen: [
    { when: "confirming a destructive or irreversible action", use: "ConfirmDialog" },
    { when: "showing an item's details while keeping the page in context", use: "Drawer" },
  ],
  example: `<Dialog.Root>
  <Dialog.Trigger variant="primary">New project</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>New project</Dialog.Title>
    <Dialog.Description>Projects group related work.</Dialog.Description>
    {/* form fields */}
    <Dialog.Footer>
      <Dialog.Close>Cancel</Dialog.Close>
      <Button variant="primary" onClick={create}>Create project</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>`,
} satisfies Contract;
