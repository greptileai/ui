import type { Story } from "../../stories";
import { MobileNavigation } from "./mobile-navigation";

import { FolderSimpleIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

const links = [
  { href: "#tasks", label: "Tasks", icon: <FolderSimpleIcon className="size-4" /> },
  { href: "#activity", label: "Activity", icon: <FolderSimpleIcon className="size-4" /> },
  { href: "#search", label: "Search", icon: <MagnifyingGlassIcon className="size-4" /> },
];

function Examples() {
  return (
    <div className="grid gap-4">
      <MobileNavigation label="Workspace with Tasks selected" currentHref="#tasks" items={links} />
      <MobileNavigation label="Workspace with Activity selected" currentHref="#activity" items={links} />
    </div>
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
