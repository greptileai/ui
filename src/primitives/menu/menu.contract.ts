import type { Contract } from "../../contract";

export default {
  name: "Menu",
  kind: "overlay",
  purpose: "A list of actions that opens from a button, such as a row's Duplicate, Move, Remove.",
  useWhen: [
    "several actions on one item that don't each need a visible button, such as a row's overflow menu",
    "related commands grouped behind one button, such as Export as CSV and Export as PDF",
  ],
  avoidWhen: [
    { when: "choosing a value that stays selected and shows in the field, such as a status or an owner", use: "Select" },
    { when: "anything besides actions, such as help text or a small form", use: "Popover" },
    { when: "one or two actions that fit on the surface", use: "Button" },
    { when: "confirming the destructive action an item starts: the item opens it", use: "ConfirmDialog" },
    { when: "turning a setting on or off", use: "Switch" },
    { when: "switching between views of the same page", use: "Tabs" },
  ],
  example: `const [deleting, setDeleting] = useState(false);

<Menu.Root>
  <Menu.Trigger variant="ghost" size="sm">Actions</Menu.Trigger>
  <Menu.Content align="end">
    <Menu.Item onClick={duplicate}>Duplicate</Menu.Item>
    <Menu.Item onClick={move}>Move</Menu.Item>
    <Menu.Separator />
    <Menu.Item tone="danger" onClick={() => setDeleting(true)}>Delete</Menu.Item>
  </Menu.Content>
</Menu.Root>

<ConfirmDialog
  open={deleting}
  onOpenChange={setDeleting}
  title='Delete "Website redesign"?'
  confirmLabel="Delete project"
  onConfirm={remove}
/>`,
} satisfies Contract;
