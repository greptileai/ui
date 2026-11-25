import { useState } from "react";
import type { Story } from "../../stories";
import * as Tabs from "./tabs";

export const Default: Story = {
  render: () => (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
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

function SectionTabs() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List aria-label="Project sections">
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">Project overview</Tabs.Panel>
      <Tabs.Panel value="activity">Project activity</Tabs.Panel>
      <Tabs.Panel value="settings">Project settings</Tabs.Panel>
    </Tabs.Root>
  );
}

function EditorTabs() {
  const [hasTests, setHasTests] = useState(true);
  return (
    <Tabs.Root defaultValue="task.ts">
      <Tabs.List aria-label="Open files">
        <Tabs.Tab value="task.ts">task.ts</Tabs.Tab>
        {hasTests && <Tabs.Tab value="task.test.ts" closeLabel="Close task.test.ts" onClose={() => setHasTests(false)}>task.test.ts</Tabs.Tab>}
      </Tabs.List>
      <Tabs.Panel value="task.ts">Task implementation</Tabs.Panel>
      {hasTests && <Tabs.Panel value="task.test.ts">Task tests</Tabs.Panel>}
    </Tabs.Root>
  );
}

function Themes({ closable = false }: { closable?: boolean }) {
  const Example = closable ? EditorTabs : SectionTabs;
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Example />
      </section>
      <section data-field-preview="Dark" className="grid gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Example />
      </section>
    </div>
  );
}

export const Studio: Story = { render: () => <Themes /> };
export const Closable: Story = { render: () => <Themes closable /> };
