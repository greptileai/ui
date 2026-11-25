import type { Meta, Story } from "../../stories";
import * as Tabs from "./tabs";

export default { title: "Tabs", component: Tabs.Root } satisfies Meta;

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
