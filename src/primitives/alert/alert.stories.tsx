import type { Meta, Story } from "../../stories";
import { Button } from "../button/button";
import * as Alert from "./alert";

export default { title: "Alert", component: Alert.Root } satisfies Meta;

type Tone = "neutral" | "info" | "success" | "warning" | "danger";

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

export const Neutral: Story = { render: () => <Example tone="neutral" /> };

export const Info: Story = { render: () => <Example tone="info" /> };

export const Success: Story = { render: () => <Example tone="success" /> };

export const Warning: Story = { render: () => <Example tone="warning" /> };

export const Danger: Story = { render: () => <Example tone="danger" /> };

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
