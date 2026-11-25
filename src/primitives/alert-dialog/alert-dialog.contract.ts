import type { Contract } from "../../contract";

export default {
  name: "AlertDialog",
  kind: "overlay",
  purpose:
    "Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it.",
  useWhen: [
    "a confirmation that needs more than a question and a sentence, such as typing the workspace's name to confirm",
  ],
  avoidWhen: [
    { when: "the standard prompt: a question, a sentence, and confirm and cancel buttons", use: "ConfirmDialog" },
    { when: "anything more than a confirm/cancel choice, such as a form", use: "Dialog" },
  ],
  example: `const [typed, setTyped] = useState("");

<AlertDialog.Root>
  <AlertDialog.Trigger variant="danger">Delete workspace</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Title>Delete "Acme"?</AlertDialog.Title>
    <AlertDialog.Description>This deletes every project in the workspace. It can't be undone.</AlertDialog.Description>
    <Field.Root>
      <Field.Label>Type the workspace's name to confirm</Field.Label>
      <Field.Input value={typed} onValueChange={setTyped} />
    </Field.Root>
    <AlertDialog.Footer>
      <AlertDialog.Close>Cancel</AlertDialog.Close>
      <AlertDialog.Close variant="danger" disabled={typed !== "Acme"} onClick={remove}>Delete workspace</AlertDialog.Close>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>`,
} satisfies Contract;
