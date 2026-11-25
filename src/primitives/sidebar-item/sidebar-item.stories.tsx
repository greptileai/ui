import type { Story } from "../../stories";
import { SidebarItem } from "./sidebar-item";

import { FolderSimpleIcon } from "@phosphor-icons/react";

function Examples() {
  const icon = <FolderSimpleIcon className="size-4" />;
  return (
    <nav aria-label="Workspace" className="grid max-w-sm gap-2">
      <SidebarItem href="#tasks" label="Tasks" icon={icon} />
      <SidebarItem href="#projects" label="Projects" current icon={icon} />
      <SidebarItem href="#activity" label="Activity" unreadCount={3} icon={icon} />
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
      </section>
      <section data-field-preview="Dark" className="grid content-start gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
