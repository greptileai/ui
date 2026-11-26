import type { Story } from "../../stories";
import { Button } from "../button/button";
import { StatePanel } from "./state-panel";

function FolderIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M2 3.5h4l1.5 1.5H14v7.5H2Z" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25v3.5M8 5.25v.01" />
    </svg>
  );
}

const empty = [
  ["Your next idea starts here", "Create a task"],
  ["Connect a repository", "Connect repository"],
  ["No matching tasks", "Clear filters"],
] as const;

const failed = [
  ["Connection interrupted", "Try again"],
  ["You don't have access", "Request access"],
  ["This task needs another try", "Try again"],
] as const;

export const Default: Story = {
  render: () => (
    <div className="grid gap-4">
      {empty.map(([title, label]) => (
        <StatePanel
          key={title}
          title={title}
          description="Give Studio a task and build something useful."
          icon={<FolderIcon />}
          action={
            <Button variant="primary" size="sm">
              {label}
            </Button>
          }
        />
      ))}
    </div>
  ),
};

export const Errors: Story = {
  render: () => (
    <div className="grid gap-4">
      {failed.map(([title, label]) => (
        <StatePanel
          key={title}
          title={title}
          description="Your work is saved. You can pick up where you left off."
          icon={<InfoIcon />}
          action={
            <Button variant="primary" size="sm">
              {label}
            </Button>
          }
        />
      ))}
    </div>
  ),
};

export const LongContent: Story = {
  viewport: "mobile",
  render: () => (
    <div className="grid max-w-3xs gap-4">
      <StatePanel
        title="This repository's default branch couldn't be found"
        description="It may have been renamed or deleted. Connect the repository again to pick a new default branch."
        icon={<InfoIcon />}
        action={
          <Button variant="primary" size="sm">
            Connect repository
          </Button>
        }
      />
      <StatePanel title="No tasks yet" />
    </div>
  ),
};
