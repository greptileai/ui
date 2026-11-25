import type { Contract } from "../../contract";

export default {
  name: "Popover",
  kind: "overlay",
  purpose:
    "A small panel that opens from a button and stays anchored to it, for help text or a quick one- or two-field edit. The rest of the page stays usable.",
  useWhen: [
    "help or details about a control that need more than a short label, such as a sentence with a link",
    "a quick edit of one or two fields in place, such as renaming an item or setting a due date",
  ],
  avoidWhen: [
    { when: "a list of actions to pick from, such as Duplicate, Move, Remove", use: "Menu" },
    { when: "choosing one value from a list of options for a form field", use: "Select" },
    { when: "a short label for a button or other element, shown on hover or focus", use: "Tooltip" },
    { when: "a form with more than two fields, or a task that should block the page until it's done", use: "Dialog" },
    { when: "asking the user to confirm a destructive action", use: "ConfirmDialog" },
    { when: "an item's full details, or content long enough to scroll", use: "Drawer" },
  ],
  example: `<Popover.Root>
  <Popover.Trigger variant="ghost" size="sm">Due date</Popover.Trigger>
  <Popover.Content align="start">
    <Popover.Title>Due date</Popover.Title>
    <Popover.Description>Everyone on the project sees this date.</Popover.Description>
    {/* one or two fields */}
    <div className="flex justify-end gap-2">
      <Popover.Close>Cancel</Popover.Close>
      <Popover.Close variant="primary" onClick={save}>Save</Popover.Close>
    </div>
  </Popover.Content>
</Popover.Root>`,
} satisfies Contract;
