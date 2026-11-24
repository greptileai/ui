import type { Contract } from "../../contract";

export default {
  name: "Switch",
  kind: "input",
  purpose: "Turns a setting on or off, taking effect as soon as it's flipped.",
  useWhen: [
    "a preference or feature that applies immediately, such as email notifications",
    "a settings page that saves each change on its own, with no Save button",
  ],
  avoidWhen: [
    { when: "a yes/no choice that's applied only when a form is submitted", use: "Checkbox" },
    { when: "choosing between more than two options", use: "Select" },
    { when: "switching between views or panels of content", use: "Tabs" },
    { when: "an action that runs once, such as Publish or Export", use: "Button" },
  ],
  example: `<Switch
  label="Email notifications"
  checked={settings.emailNotifications}
  onCheckedChange={(on) => saveSettings({ emailNotifications: on })}
/>`,
} satisfies Contract;
