import { Field, Select } from "@greptile/ui";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
];

export function RoleField() {
  return (
    // Field.Root adds the description and error; Select.Label is the label.
    <Field.Root name="role">
      <Select.Root items={roles} defaultValue="viewer">
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a role" />
        </Select.Trigger>
        <Select.Content>
          {roles.map((role) => (
            <Select.Item key={role.value} value={role.value}>
              {role.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
      <Field.Description>Admins can invite and remove people.</Field.Description>
    </Field.Root>
  );
}
