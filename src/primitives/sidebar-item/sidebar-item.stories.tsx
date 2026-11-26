import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { SidebarItem } from "./sidebar-item";

function FolderIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="size-4">
      <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.75l1.5 1.5h4.75A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" />
    </svg>
  );
}

function PullRequestIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <circle cx="4" cy="3.5" r="1.5" />
      <circle cx="4" cy="12.5" r="1.5" />
      <circle cx="12" cy="12.5" r="1.5" />
      <path d="M4 5v6M12 11V6.5a2 2 0 0 0-2-2H7.5M9 3 7.5 4.5 9 6" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className="size-4">
      <path d="M8 3.5v9M3.5 8h9" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5 5 13h6l.5-8.5" />
    </svg>
  );
}

function Status({ label, active = false }: { label: string; active?: boolean }) {
  return (
    <span className={active ? "inline-flex items-center gap-1 text-info" : "inline-flex items-center gap-1"}>
      <span aria-hidden="true" className="size-1 rounded-full bg-current" />
      {label}
    </span>
  );
}

function PullRequests() {
  const [showFirst, setShowFirst] = useState(true);
  const [showDraft, setShowDraft] = useState(false);

  return (
    <nav aria-label="Pull requests" className="grid max-w-sm gap-2">
      <SidebarItem
        href="#pull-requests"
        label="Pull requests"
        icon={<PullRequestIcon />}
        actions={
          <Button variant="ghost" size="icon" aria-label="Add pull request" onClick={() => setShowDraft(true)}>
            <PlusIcon />
          </Button>
        }
      />
      <div className="grid gap-1 ps-4">
        {showFirst && (
          <SidebarItem
            href="#pr-42"
            label="Improve checkout flow"
            icon={<PullRequestIcon />}
            current
            metadata={
              <>
                <span>#42</span>
                <span>Greptile 4/5</span>
                <Status label="Working" active />
              </>
            }
            actions={
              <Button variant="ghost" size="icon" aria-label="Remove Improve checkout flow" onClick={() => setShowFirst(false)}>
                <TrashIcon />
              </Button>
            }
          />
        )}
        <SidebarItem
          href="#pr-43"
          label="Update billing copy"
          icon={<PullRequestIcon />}
          metadata={
            <>
              <span>#43</span>
              <span>Greptile 5/5</span>
              <Status label="Waiting" />
            </>
          }
        />
        {showDraft && <SidebarItem href="#pr-draft" label="Draft pull request" icon={<PullRequestIcon />} metadata="Draft" />}
      </div>
    </nav>
  );
}

export const Default: Story = {
  render: () => (
    <nav aria-label="Workspace" className="grid max-w-sm gap-2">
      <SidebarItem href="#tasks" label="Tasks" icon={<FolderIcon />} />
      <SidebarItem href="#projects" label="Projects" icon={<FolderIcon />} current />
      <SidebarItem href="#activity" label="Activity" icon={<FolderIcon />} unreadCount={3} />
    </nav>
  ),
};

export const DetailsAndActions: Story = { render: () => <PullRequests /> };

export const LongLabel: Story = {
  viewport: "mobile",
  render: () => (
    <nav aria-label="Workspace" className="grid max-w-3xs gap-2">
      <SidebarItem
        href="#migration"
        label="Migrate the billing service to the new payments provider before the end of the quarter"
        icon={<FolderIcon />}
        unreadCount={128}
        metadata={
          <>
            <span>#1204</span>
            <span>Greptile 3/5</span>
            <Status label="Changes requested" />
          </>
        }
      />
      <SidebarItem href="#settings" label="Workspace settings and integrations" icon={<FolderIcon />} current />
    </nav>
  ),
};
