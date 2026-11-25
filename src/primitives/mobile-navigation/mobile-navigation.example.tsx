import { MobileNavigation } from "@greptile/ui";

import { FolderSimpleIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

export function WorkspaceMobileNav({ currentHref }: { currentHref: string }) {
  return <MobileNavigation label="Workspace" currentHref={currentHref} items={[
    { href: "/tasks", label: "Tasks", icon: <FolderSimpleIcon className="size-4" /> },
    { href: "/search", label: "Search", icon: <MagnifyingGlassIcon className="size-4" /> },
  ]} />;
}
