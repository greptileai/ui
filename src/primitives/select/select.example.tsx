import { Field, Select } from "@greptile/ui";
import { CodeIcon, FlaskIcon, RocketLaunchIcon } from "@phosphor-icons/react";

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

const environments = [
  { value: "development", label: "Development", Icon: CodeIcon },
  { value: "staging", label: "Staging", Icon: FlaskIcon },
  { value: "production", label: "Production", Icon: RocketLaunchIcon },
];

export function EnvironmentField({ value, onValueChange }: { value: string | null; onValueChange: (value: string | null) => void }) {
  const SelectedIcon = environments.find(item => item.value === value)?.Icon;
  return (
    <Field.Root name="environment">
      <Select.Root items={environments} value={value} onValueChange={onValueChange}>
        <Select.Label>Environment</Select.Label>
        <Select.Trigger leadingIcon={SelectedIcon && <SelectedIcon className="size-4" />}>
          <Select.Value placeholder="Choose an environment" />
        </Select.Trigger>
        <Select.Content>
          {environments.map(({ value, label, Icon }) => (
            <Select.Item key={value} value={value} leadingIcon={<Icon className="size-4" />}>{label}</Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </Field.Root>
  );
}
