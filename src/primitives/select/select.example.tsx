import type { ReactNode } from "react";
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

type Environment = { value: string; label: string; icon: ReactNode };

export function EnvironmentField({
  environments,
  value,
  onValueChange,
}: {
  environments: Environment[];
  value: string | null;
  onValueChange: (value: string | null) => void;
}) {
  return (
    // The trigger shows the selected option's icon beside its label.
    <Field.Root name="environment">
      <Select.Root items={environments} value={value} onValueChange={onValueChange}>
        <Select.Label>Environment</Select.Label>
        <Select.Trigger leadingIcon={environments.find((environment) => environment.value === value)?.icon}>
          <Select.Value placeholder="Choose an environment" />
        </Select.Trigger>
        <Select.Content>
          {environments.map((environment) => (
            <Select.Item key={environment.value} value={environment.value} leadingIcon={environment.icon}>
              {environment.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </Field.Root>
  );
}
