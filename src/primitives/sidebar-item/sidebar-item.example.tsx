import { SidebarItem } from "@greptile/ui";

function FolderIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="size-4">
      <path d="M2 4.5A1.5 1.5 0 0 1 3.5 3h2.75l1.5 1.5h4.75A1.5 1.5 0 0 1 14 6v5.5a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 2 11.5z" />
    </svg>
  );
}

export function WorkspaceSidebar({ currentPath, unreadActivity }: { currentPath: string; unreadActivity: number }) {
  return (
    <nav aria-label="Workspace" className="grid gap-2">
      <SidebarItem href="/tasks" label="Tasks" icon={<FolderIcon />} current={currentPath === "/tasks"} />
      <SidebarItem href="/projects" label="Projects" icon={<FolderIcon />} current={currentPath === "/projects"} />
      <SidebarItem
        href="/activity"
        label="Activity"
        icon={<FolderIcon />}
        current={currentPath === "/activity"}
        unreadCount={unreadActivity}
      />
    </nav>
  );
}
