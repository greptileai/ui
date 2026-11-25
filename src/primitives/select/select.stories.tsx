"use client";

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
  { value: "development", label: "Development" },
  { value: "staging", label: "Staging" },
  { value: "production", label: "Production" },
];

function SelectPanel({ mode, showOpen = false }: { mode: "Light" | "Dark"; showOpen?: boolean }) {
  const [panel, setPanel] = useState<HTMLElement | null>(null);
  return (
    <section
      ref={setPanel}
      aria-label={mode}
      className={mode === "Light" ? "relative rounded-lg p-4 scheme-light" : "relative rounded-lg p-4 scheme-dark"}
      data-field-preview={mode}
    >
      <h2 className="mb-4 text-caption text-field-muted">{mode}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {(["Default", "Open", "Disabled"] as const).map(state => (
          <div key={state} className="w-full max-w-sm" data-select-preview-open={state === "Open" && showOpen ? "" : undefined}>
            <h3 className="mb-2 text-field-message text-field-muted">{state}</h3>
            <Field.Root name="environment" disabled={state === "Disabled"}>
              <Select.Root items={environments} defaultValue="development" defaultOpen={state === "Open" && showOpen}>
                <Select.Label>Environment</Select.Label>
                <Select.Trigger controlSize="lg"><Select.Value /></Select.Trigger>
                <Select.Content portalContainer={panel}>
                  {environments.map(item => <Select.Item key={item.value} value={item.value}>{item.label}</Select.Item>)}
                </Select.Content>
              </Select.Root>
            </Field.Root>
          </div>
        ))}
      </div>
    </section>
  );
}

export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <SelectPanel mode="Light" />
      <SelectPanel mode="Dark" />
    </div>
  ),
};

export const OpenLight: Story = { render: () => <SelectPanel mode="Light" showOpen /> };
export const OpenDark: Story = { render: () => <SelectPanel mode="Dark" showOpen /> };

export const Sizes: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      {(["compact", "sm", "md", "lg"] as const).map(size => (
        <Field.Root key={size} name={size}>
          <Select.Root items={environments} defaultValue="development">
            <Select.Label>{size}</Select.Label>
            <Select.Trigger controlSize={size}><Select.Value /></Select.Trigger>
            <Select.Content>
              {environments.map(item => <Select.Item key={item.value} value={item.value}>{item.label}</Select.Item>)}
            </Select.Content>
          </Select.Root>
        </Field.Root>
      ))}
    </div>
  ),
};

function IconExample() {
  const [value, setValue] = useState<string | null>("development");
  return <div className="max-w-sm"><EnvironmentField value={value} onValueChange={setValue} /></div>;
}

export const WithIcons: Story = { render: () => <IconExample /> };
