import { useState } from "react";
import { CheckIcon, InfoIcon } from "@phosphor-icons/react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import * as Alert from "./alert";

type Tone = NonNullable<Alert.RootProps["tone"]>;

const examples: Record<Tone, { title: string; description: string; action?: string }> = {
  neutral: {
    title: "You're viewing a shared copy",
    description: "Changes you make here won't affect the original project.",
  },
  info: {
    title: "This project is read-only",
    description: "It's read-only. Restore it to make changes.",
    action: "Restore project",
  },
  success: {
    title: "Import finished",
    description: "248 tasks were added to Website redesign.",
  },
  warning: {
    title: "Your trial ends in 3 days",
    description: "Add a payment method to keep your projects after the trial.",
    action: "Add payment method",
  },
  danger: {
    title: "Couldn't save changes",
    description: "Check your connection and try again. Your edits are still here.",
    action: "Try again",
  },
};

function Example({ tone }: { tone: Tone }) {
  const { title, description, action } = examples[tone];
  return (
    <Alert.Root tone={tone}>
      <Alert.Title>{title}</Alert.Title>
      <Alert.Description>{description}</Alert.Description>
      {action && (
        <Alert.Actions>
          <Button>{action}</Button>
        </Alert.Actions>
      )}
    </Alert.Root>
  );
}

export const Tones: Story = {
  render: () => (
    <div className="flex max-w-xl flex-col gap-4">
      <Example tone="neutral" />
      <Example tone="info" />
      <Example tone="success" />
      <Example tone="warning" />
      <Example tone="danger" />
    </div>
  ),
};

export const LongMessage: Story = {
  render: () => (
    <div className="max-w-sm">
      <Alert.Root tone="warning">
        <Alert.Title>Some tasks in Quarterly planning for the platform infrastructure migration couldn't be imported</Alert.Title>
        <Alert.Description>
          {"Twelve rows had a due date before the project's start date, and three rows named an assignee who isn't a member of this workspace. ".repeat(3)}
        </Alert.Description>
        <Alert.Actions>
          <Button>Download skipped rows</Button>
          <Button variant="ghost">Dismiss</Button>
        </Alert.Actions>
      </Alert.Root>
    </div>
  ),
};

function Banners() {
  return (
    <div className="grid max-w-sm gap-2">
      <Alert.Root tone="info" icon={<InfoIcon className="size-4" />}>Your changes are saved.</Alert.Root>
      <Alert.Root tone="success" icon={<CheckIcon className="size-4" />}>Pull request created.</Alert.Root>
      <Alert.Root tone="warning" icon={<InfoIcon className="size-4" />}>Connection expires soon.</Alert.Root>
      <Alert.Root tone="danger" icon={<InfoIcon className="size-4" />}>Could not save. Try again.</Alert.Root>
    </div>
  );
}

export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid gap-4 rounded-lg p-4 scheme-light"><h2 className="text-caption text-field-muted">Light</h2><Banners /></section>
      <section data-field-preview="Dark" className="grid gap-4 rounded-lg p-4 scheme-dark"><h2 className="text-caption text-field-muted">Dark</h2><Banners /></section>
    </div>
  ),
};

function ActionBanner() {
  const [reconnected, setReconnected] = useState(false);
  return reconnected ? (
    <Alert.Root tone="success" live icon={<CheckIcon className="size-4" />}>Connection restored.</Alert.Root>
  ) : (
    <Alert.Root
      tone="warning"
      icon={<InfoIcon className="size-4" />}
      actions={<Button size="sm" onClick={() => setReconnected(true)}>Reconnect</Button>}
    >
      Connection expires soon.
    </Alert.Root>
  );
}

export const Actions: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid gap-4 rounded-lg p-4 scheme-light"><h2 className="text-caption text-field-muted">Light</h2><ActionBanner /></section>
      <section data-field-preview="Dark" className="grid gap-4 rounded-lg p-4 scheme-dark"><h2 className="text-caption text-field-muted">Dark</h2><ActionBanner /></section>
    </div>
  ),
};

export const NarrowActions: Story = { render: () => <ActionBanner />, viewport: "mobile" };
