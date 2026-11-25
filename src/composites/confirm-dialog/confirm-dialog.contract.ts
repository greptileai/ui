import type { Contract } from "../../contract";

export default {
  name: "ConfirmDialog",
  kind: "overlay",
  purpose:
    "The standard prompt before a destructive or irreversible action: a question, an optional sentence, and confirm and cancel buttons. Clicking outside doesn't dismiss it.",
  useWhen: [
    "deleting, discarding, or revoking something",
    "leaving a page with unsaved changes",
    "an irreversible step that destroys nothing, such as publishing: use `tone=\"default\"`",
    "confirming an action picked from a Menu: control `open` and set it from the item's `onClick`",
  ],
  avoidWhen: [
    { when: "the prompt needs custom content, such as typing the project's name to confirm", use: "AlertDialog" },
    { when: "anything beyond confirm or cancel, such as a form", use: "Dialog" },
  ],
  example: `// With its own button
<ConfirmDialog
  trigger="Delete project"
  title='Delete "Website redesign"?'
  description="This deletes the project and its history. It can't be undone."
  confirmLabel="Delete project"
  onConfirm={remove}
/>

// Opened from a Menu item
const [deleting, setDeleting] = useState(false);

<Menu.Root>
  <Menu.Trigger variant="ghost" size="sm">Actions</Menu.Trigger>
  <Menu.Content align="end">
    <Menu.Item tone="danger" onClick={() => setDeleting(true)}>Delete</Menu.Item>
  </Menu.Content>
</Menu.Root>
<ConfirmDialog
  open={deleting}
  onOpenChange={setDeleting}
  title='Delete "Website redesign"?'
  description="This deletes the project and its history. It can't be undone."
  confirmLabel="Delete project"
  onConfirm={remove}
/>`,
} satisfies Contract;
