import type { Contract } from "../../contract";

export default {
  name: "Select",
  kind: "input",
  purpose: "Picks one value from a short, fixed list of options shown in a dropdown.",
  useWhen: [
    "choosing one value for a form from a known list, such as a role, time zone, or status",
    "a filter or sort order with a fixed set of choices",
  ],
  avoidWhen: [
    { when: "a list of actions to run, such as Duplicate, Move, Remove, rather than a value to keep", use: "Menu" },
    { when: "a value people type freely", use: "Field" },
    { when: "a single yes/no choice: don't build a Yes/No select", use: "Checkbox" },
    { when: "an on/off setting that takes effect immediately", use: "Switch" },
    { when: "switching between views or panels of content on the same page", use: "Tabs" },
  ],
  example: `const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
];

{/* Field.Root adds the description and error; Select.Label is the label. */}
<Field.Root name="role">
  <Select.Root items={roles} defaultValue="viewer">
    <Select.Label>Role</Select.Label>
    <Select.Trigger>
      <Select.Value placeholder="Choose a role" />
    </Select.Trigger>
    <Select.Content>
      {roles.map((role) => (
        <Select.Item key={role.value} value={role.value}>{role.label}</Select.Item>
      ))}
    </Select.Content>
  </Select.Root>
  <Field.Description>Admins can invite and remove people.</Field.Description>
</Field.Root>`,
} satisfies Contract;
