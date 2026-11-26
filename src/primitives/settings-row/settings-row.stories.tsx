import { useState } from "react";
import type { Story } from "../../stories";
import { Badge } from "../badge/badge";
import { Button } from "../button/button";
import * as Field from "../field/field";
import * as Select from "../select/select";
import { Switch } from "../switch/switch";
import { SettingsRow } from "./settings-row";

const delivery = {
  both: "Email and desktop",
  desktop: "Desktop only",
  email: "Email only",
};
const models = {
  balanced: "Balanced",
  fast: "Fast",
  thorough: "Thorough",
};

function Preferences() {
  return (
    <>
      <SettingsRow
        title="Task notifications"
        description="Get notified when your input is needed."
        action={<Switch label={null} aria-label="Task notifications" defaultChecked />}
      />
      <SettingsRow
        title="Notification delivery"
        description="Choose where notifications arrive."
        action={
          <Select.Root defaultValue="both" items={delivery}>
            <Select.Trigger aria-label="Notification delivery"><Select.Value /></Select.Trigger>
            <Select.Content>
              {Object.entries(delivery).map(([value, label]) => <Select.Item key={value} value={value}>{label}</Select.Item>)}
            </Select.Content>
          </Select.Root>
        }
      />
      <SettingsRow
        title="Workspace name"
        description="Shown to members of this workspace."
        action={<Field.Input aria-label="Workspace name" defaultValue="Greptile Studio" />}
      />
    </>
  );
}

function People() {
  const [resent, setResent] = useState(false);
  const [expiredResent, setExpiredResent] = useState(false);
  return (
    <>
      <SettingsRow title="Ravina" description="ravina@example.com" action={<Badge tone="info">Owner</Badge>} />
      <SettingsRow title="Alex" description="alex@example.com" action={<Badge tone="info">Admin</Badge>} />
      <SettingsRow title="Morgan" description="morgan@example.com" action={<Badge tone="info">Member</Badge>} />
      <SettingsRow
        title="taylor@example.com"
        description={resent ? "Invitation resent" : "Pending · expires in 7 days"}
        action={<Button type="button" size="sm" onClick={() => setResent(true)}>Resend invite</Button>}
      />
      <SettingsRow title="jules@example.com" description={expiredResent ? "Invitation resent" : "Invitation expired"} action={<Button type="button" size="sm" onClick={() => setExpiredResent(true)}>Resend invite</Button>} />
      <SettingsRow title="remy@example.com" description="Joined the workspace" action={<Badge tone="success">Accepted</Badge>} />
    </>
  );
}

function Work() {
  return (
    <>
      <SettingsRow title="Model" description="Choose the model for new tasks." action={
        <Select.Root defaultValue="balanced" items={models}>
          <Select.Trigger aria-label="Model"><Select.Value /></Select.Trigger>
          <Select.Content>
            <Select.Item value="balanced">Balanced · Recommended</Select.Item>
            <Select.Item value="fast">Fast · Everyday edits</Select.Item>
            <Select.Item value="thorough">Thorough · Complex work</Select.Item>
          </Select.Content>
        </Select.Root>
      } />
      <SettingsRow title="Create a task" description="Keyboard shortcut" action={<kbd className="rounded-sm bg-surface-muted px-2 py-1 text-caption text-ink">N</kbd>} />
      <SettingsRow title="Create a task" description="Remapped shortcut" action={<kbd className="rounded-sm bg-surface-muted px-2 py-1 text-caption text-ink">Alt N</kbd>} />
    </>
  );
}

function SettingsExamples() {
  return (
    <div className="grid max-w-md gap-4">
      <div><Preferences /></div>
      <div><People /></div>
      <div><Work /></div>
    </div>
  );
}

function LongContent() {
  return (
    <SettingsRow
      title="Review pull requests from forked repositories automatically"
      description="Greptile reviews a pull request from a fork as soon as it's opened, using this workspace's rules and the repository's default branch."
      action={<Button type="button">Manage repository access</Button>}
    />
  );
}

export const Default: Story = { render: () => <SettingsExamples /> };

export const NarrowViewport: Story = {
  render: () => (
    <div className="grid gap-4">
      <SettingsExamples />
      <div className="max-w-md">
        <LongContent />
      </div>
    </div>
  ),
  viewport: "mobile",
};
