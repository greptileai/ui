import type { Contract } from "../../contract";

export default {
  name: "Tabs",
  kind: "layout",
  purpose: "Switches between a few related views of the same page or item, showing one panel at a time.",
  useWhen: [
    "splitting an item's details into sections people move between, such as Overview, Activity, and Settings",
    "a page with a few groups of content that don't need to be seen at the same time",
  ],
  avoidWhen: [
    { when: "choosing a value that's saved with a form", use: "Select" },
    { when: "turning one setting on or off", use: "Switch" },
    { when: "a list of actions to run on the page or item", use: "Menu" },
  ],
  example: `<Tabs.Root defaultValue="overview">
  <Tabs.List>
    <Tabs.Tab value="overview">Overview</Tabs.Tab>
    <Tabs.Tab value="activity">Activity</Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="overview">{/* overview */}</Tabs.Panel>
  <Tabs.Panel value="activity">{/* activity */}</Tabs.Panel>
  <Tabs.Panel value="settings">{/* settings */}</Tabs.Panel>
</Tabs.Root>`,
} satisfies Contract;
