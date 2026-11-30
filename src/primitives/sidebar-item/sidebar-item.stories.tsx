import { FolderSimpleIcon, GitPullRequestIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { SidebarItem } from "./sidebar-item";

const folder = <FolderSimpleIcon aria-hidden weight="bold" className="size-4" />;
const pullRequest = <GitPullRequestIcon aria-hidden weight="bold" className="size-4" />;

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
        icon={pullRequest}
        actions={
          <Button variant="ghost" size="icon" aria-label="Add pull request" onClick={() => setShowDraft(true)}>
            <PlusIcon aria-hidden weight="bold" className="size-4" />
          </Button>
        }
      />
      <div className="grid gap-1 ps-4">
        {showFirst && (
          <SidebarItem
            href="#pr-42"
            label="Improve checkout flow"
            icon={pullRequest}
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
                <TrashIcon aria-hidden weight="bold" className="size-4" />
              </Button>
            }
          />
        )}
        <SidebarItem
          href="#pr-43"
          label="Update billing copy"
          icon={pullRequest}
          metadata={
            <>
              <span>#43</span>
              <span>Greptile 5/5</span>
              <Status label="Waiting" />
            </>
          }
        />
        {showDraft && <SidebarItem href="#pr-draft" label="Draft pull request" icon={pullRequest} metadata="Draft" />}
      </div>
    </nav>
  );
}

export const Default: Story = {
  render: () => (
    <nav aria-label="Workspace" className="grid max-w-sm gap-2">
      <SidebarItem href="#tasks" label="Tasks" icon={folder} />
      <SidebarItem href="#projects" label="Projects" icon={folder} current />
      <SidebarItem href="#activity" label="Activity" icon={folder} unreadCount={3} />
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
        icon={folder}
        unreadCount={128}
        metadata={
          <>
            <span>#1204</span>
            <span>Greptile 3/5</span>
            <Status label="Changes requested" />
          </>
        }
      />
      <SidebarItem href="#settings" label="Workspace settings and integrations" icon={folder} current />
    </nav>
  ),
};
