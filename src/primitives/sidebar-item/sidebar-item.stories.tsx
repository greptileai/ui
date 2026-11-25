import { Button } from "@base-ui/react/button";
import { FolderSimpleIcon, GitPullRequestIcon, PlusIcon, TrashIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Story } from "../../stories";
import { SidebarItem } from "./sidebar-item";

function Examples({ label = "Workspace" }: { label?: string }) {
  const icon = <FolderSimpleIcon className="size-4" />;
  return (
    <nav aria-label={label} className="grid max-w-sm gap-2">
      <SidebarItem href="#tasks" label="Tasks" icon={icon} />
      <SidebarItem href="#projects" label="Projects" current icon={icon} />
      <SidebarItem href="#activity" label="Activity" unreadCount={3} icon={icon} />
    </nav>
  );
}


const actionClasses = "flex size-6 items-center justify-center rounded-sm text-field-muted outline-none hover:text-field-ink focus-visible:ring-1 focus-visible:ring-field-focus";

function PullRequests({ label }: { label: string }) {
  const [showFirst, setShowFirst] = useState(true);
  const [showDraft, setShowDraft] = useState(false);
  const icon = <GitPullRequestIcon className="size-4" />;

  return (
    <nav aria-label={label} className="grid max-w-sm gap-2">
      <SidebarItem href="#pull-requests" label="Pull requests" icon={icon} actions={
        <Button aria-label="Add pull request" type="button" onClick={() => setShowDraft(true)} className={actionClasses}>
          <PlusIcon aria-hidden className="size-4" />
        </Button>
      } />
      <div className="grid gap-1 ps-4">
        {showFirst && (
          <SidebarItem href="#pr-42" label="Improve checkout flow" icon={icon} current metadata={
            <>
              <span>#42</span>
              <span>Greptile 4/5</span>
              <span className="inline-flex items-center gap-1 text-sidebar-unread-ink">
                <span aria-hidden className="size-1 rounded-full bg-current" />Working
              </span>
            </>
          } actions={
            <Button aria-label="Remove Improve checkout flow" type="button" onClick={() => setShowFirst(false)} className={actionClasses}>
              <TrashIcon aria-hidden className="size-4" />
            </Button>
          } />
        )}
        <SidebarItem href="#pr-43" label="Update billing copy" icon={icon} metadata={
          <>
            <span>#43</span>
            <span>Greptile 5/5</span>
            <span className="inline-flex items-center gap-1">
              <span aria-hidden className="size-1 rounded-full bg-current" />Waiting
            </span>
          </>
        } />
        {showDraft && <SidebarItem href="#pr-draft" label="Draft pull request" icon={icon} metadata="Draft" />}
      </div>
    </nav>
  );
}

export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid content-start gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Examples />
        <PullRequests label="Pull requests, light" />
      </section>
      <section data-field-preview="Dark" className="grid content-start gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Examples label="Dark workspace" />
        <PullRequests label="Pull requests, dark" />
      </section>
    </div>
  ),
};
