import { SidebarItem } from "@greptile/ui";
import { FolderSimpleIcon } from "@phosphor-icons/react/ssr";

const folder = <FolderSimpleIcon aria-hidden weight="bold" className="size-4" />;

export function WorkspaceSidebar({ currentPath, unreadActivity }: { currentPath: string; unreadActivity: number }) {
  return (
    <nav aria-label="Workspace" className="grid gap-2">
      <SidebarItem href="/tasks" label="Tasks" icon={folder} current={currentPath === "/tasks"} />
      <SidebarItem href="/projects" label="Projects" icon={folder} current={currentPath === "/projects"} />
      <SidebarItem
        href="/activity"
        label="Activity"
        icon={folder}
        current={currentPath === "/activity"}
        unreadCount={unreadActivity}
      />
    </nav>
  );
}
