import { SidebarItem } from "@greptile/ui";

import { FolderSimpleIcon } from "@phosphor-icons/react";

export function TasksSidebarItem({ current, unreadCount }: { current: boolean; unreadCount: number }) {
  return <SidebarItem href="/tasks" label="Tasks" icon={<FolderSimpleIcon className="size-4" />} current={current} unreadCount={unreadCount} />;
}
