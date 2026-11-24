import type { Contract } from "../../contract";

export default {
  name: "AlertDialog",
  kind: "overlay",
  purpose:
    "Asks the user to confirm or cancel an important action, usually destructive or irreversible. Clicking outside doesn't dismiss it.",
  useWhen: [
    "deleting, discarding, or revoking something",
    "leaving a page with unsaved changes",
  ],
  avoidWhen: [
    { when: "anything more than a confirm/cancel choice, such as a form", use: "Dialog" },
  ],
  example: `<AlertDialog.Root>
  <AlertDialog.Trigger variant="danger">Delete project</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Title>Delete "Website redesign"?</AlertDialog.Title>
    <AlertDialog.Description>This deletes the project and its history. It can't be undone.</AlertDialog.Description>
    <AlertDialog.Footer>
      <AlertDialog.Close>Cancel</AlertDialog.Close>
      <AlertDialog.Close variant="danger" onClick={remove}>Delete project</AlertDialog.Close>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>`,
} satisfies Contract;
