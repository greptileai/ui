"use client";

import { CodeIcon, FlaskIcon, RocketLaunchIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import * as Field from "../field/field";
import * as Select from "./select";
import { EnvironmentField } from "./select.example";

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

const environments = [
  { value: "development", label: "Development", icon: <CodeIcon className="size-4" /> },
  { value: "staging", label: "Staging", icon: <FlaskIcon className="size-4" /> },
  { value: "production", label: "Production", icon: <RocketLaunchIcon className="size-4" /> },
];

export const Open: Story = {
  render: () => (
    <div className="w-3xs">
      <Select.Root items={roles} defaultValue="editor" defaultOpen>
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          {roles.map((role) => (
            <Select.Item key={role.value} value={role.value}>
              {role.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      {(["compact", "sm", "md", "lg"] as const).map((size) => (
        <Field.Root key={size} name={size}>
          <Select.Root items={roles} defaultValue="editor">
            <Select.Label>{size}</Select.Label>
            <Select.Trigger size={size}>
              <Select.Value />
            </Select.Trigger>
            <Select.Content>
              {roles.map((role) => (
                <Select.Item key={role.value} value={role.value}>
                  {role.label}
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
        </Field.Root>
      ))}
    </div>
  ),
};

function IconsExample() {
  const [value, setValue] = useState<string | null>("development");
  return (
    <div className="w-3xs">
      <EnvironmentField environments={environments} value={value} onValueChange={setValue} />
    </div>
  );
}

export const Icons: Story = { render: () => <IconsExample /> };
