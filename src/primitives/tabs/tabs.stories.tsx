import { PulseIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import * as Tabs from "./tabs";

export const Default: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">
          <PulseIcon aria-hidden className="size-3.5" />
          Activity
        </Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <p>Refresh the marketing site for the spring launch.</p>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <p>Maya Chen moved the project to In review.</p>
      </Tabs.Panel>
      <Tabs.Panel value="settings">
        <p>Only members of the Design team can edit this project.</p>
      </Tabs.Panel>
    </Tabs.Root>
  ),
};

export const Small: Story = {
  render: () => (
    <Tabs.Root defaultValue="all">
      <Tabs.List size="sm">
        <Tabs.Tab value="all">All</Tabs.Tab>
        <Tabs.Tab value="sessions">Sessions</Tabs.Tab>
        <Tabs.Tab value="actions">Actions</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="all">
        <p>All commands and recent sessions.</p>
      </Tabs.Panel>
      <Tabs.Panel value="sessions">
        <p>Recent sessions.</p>
      </Tabs.Panel>
      <Tabs.Panel value="actions">
        <p>Quick actions.</p>
      </Tabs.Panel>
    </Tabs.Root>
  ),
};

const sections = [
  "Overview",
  "Activity",
  "Tasks",
  "Files",
  "Comments",
  "Milestones",
  "Budget",
  "Members",
  "Integrations",
  "Automations",
  "Reports",
  "Settings",
];

export const ManyTabs: Story = {
  render: () => (
    <div className="max-w-sm">
      <Tabs.Root defaultValue="Milestones">
        <Tabs.List>
          {sections.map((section) => (
            <Tabs.Tab key={section} value={section}>
              {section}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {sections.map((section) => (
          <Tabs.Panel key={section} value={section}>
            <p>{section} for Website redesign.</p>
          </Tabs.Panel>
        ))}
      </Tabs.Root>
    </div>
  ),
};

export const LongLabels: Story = {
  render: () => (
    <div className="max-w-sm">
      <Tabs.Root defaultValue="usage">
        <Tabs.List>
          <Tabs.Tab value="usage">Usage across every workspace in the organization</Tabs.Tab>
          <Tabs.Tab value="billing">Billing contacts and invoice history</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="usage">
          <p>Seats and storage used this billing period.</p>
        </Tabs.Panel>
        <Tabs.Panel value="billing">
          <p>Who receives invoices, and every invoice since you signed up.</p>
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  ),
};

function OpenFiles() {
  const [files, setFiles] = useState(["task.ts", "task.test.ts", "README.md"]);
  const [selected, setSelected] = useState("task.test.ts");

  function close(file: string) {
    const remaining = files.filter((name) => name !== file);
    setFiles(remaining);
    if (file === selected) setSelected(remaining[Math.max(0, files.indexOf(file) - 1)] ?? "");
  }

  return (
    <Tabs.Root value={selected} onValueChange={(value) => setSelected(String(value))}>
      <Tabs.List aria-label="Open files">
        {files.map((file) => (
          <Tabs.Tab key={file} value={file} closeLabel={`Close ${file}`} onClose={() => close(file)}>
            {file}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {files.map((file) => (
        <Tabs.Panel key={file} value={file}>
          <p>The contents of {file}.</p>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}

export const Closable: Story = { render: () => <OpenFiles /> };

export const Disabled: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="billing" disabled>
          Billing
        </Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">
        <p>Refresh the marketing site for the spring launch.</p>
      </Tabs.Panel>
      <Tabs.Panel value="activity">
        <p>Maya Chen moved the project to In review.</p>
      </Tabs.Panel>
      <Tabs.Panel value="billing">
        <p>Only owners can see billing.</p>
      </Tabs.Panel>
    </Tabs.Root>
  ),
};
