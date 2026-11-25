import type { Meta, Story } from "../../stories";
import * as Field from "../field/field";
import * as Select from "./select";

export default { title: "Select", component: Select.Root } satisfies Meta;

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
];

function Example({
  label = "Role",
  items = roles,
  defaultValue = null,
  disabled = false,
  invalid = false,
  error,
}: {
  label?: string;
  items?: { value: string; label: string }[];
  defaultValue?: string | null;
  disabled?: boolean;
  invalid?: boolean;
  error?: string;
}) {
  return (
    <div className="w-3xs">
      <Field.Root name="role" disabled={disabled} invalid={invalid}>
        <Select.Root items={items} defaultValue={defaultValue}>
          <Select.Label>{label}</Select.Label>
          <Select.Trigger>
            <Select.Value placeholder="Choose a role" />
          </Select.Trigger>
          <Select.Content>
            {items.map((item) => (
              <Select.Item key={item.value} value={item.value}>
                {item.label}
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Root>
        <Field.Description>Admins can invite and remove people.</Field.Description>
        <Field.Error>{error}</Field.Error>
      </Field.Root>
    </div>
  );
}

export const Default: Story = { render: () => <Example /> };

export const Disabled: Story = { render: () => <Example defaultValue="editor" disabled /> };

export const Invalid: Story = {
  render: () => <Example invalid error="Choose a role before sending the invitation." />,
};

export const LongLabel: Story = {
  render: () => (
    <Example
      label="Role for everyone invited from the partner agency during the spring launch"
      items={[
        ...roles,
        { value: "billing", label: "Billing administrator with access to invoices, payment methods, and tax documents" },
      ]}
      defaultValue="billing"
    />
  ),
};
