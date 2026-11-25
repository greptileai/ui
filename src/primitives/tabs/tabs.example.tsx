import { Tabs } from "@greptile/ui";

export function ProjectTabs() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">The project's goal, owner and due date.</Tabs.Panel>
      <Tabs.Panel value="activity">Recent changes, newest first.</Tabs.Panel>
      <Tabs.Panel value="settings">Who can see and edit the project.</Tabs.Panel>
    </Tabs.Root>
  );
}
