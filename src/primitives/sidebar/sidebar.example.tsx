import { Menu, Sidebar } from "@greptile/ui";
import { FolderIcon, NotePencilIcon } from "@phosphor-icons/react/ssr";
import { useId, useState } from "react";

type Session = { id: string; title: string };

export function SessionsSidebar({
  currentPath,
  folder,
  sessions,
}: {
  currentPath: string;
  folder: { name: string; sessions: Session[] };
  sessions: Session[];
}) {
  const [open, setOpen] = useState(true);
  const [folderOpen, setFolderOpen] = useState(false);
  const recentId = useId();
  const folderId = useId();
  const row = (session: Session) => (
    <Sidebar.Row key={session.id} href={`/s/${session.id}`} current={currentPath === `/s/${session.id}`}>
      {session.title}
    </Sidebar.Row>
  );

  return (
    <Sidebar.Root>
      <Sidebar.Header
        title={
          <Sidebar.Switcher label="Code">
            <Menu.LinkItem href="/bots">Bots</Menu.LinkItem>
            <Menu.LinkItem href="/apps">Apps</Menu.LinkItem>
          </Sidebar.Switcher>
        }
      />
      <Sidebar.Action href="/" icon={<NotePencilIcon aria-hidden className="size-4" />}>
        New session
      </Sidebar.Action>
      <Sidebar.SectionLabel expanded={open} onExpandedChange={setOpen} aria-controls={recentId}>
        Recent
      </Sidebar.SectionLabel>
      <div id={recentId} hidden={!open}>
        <Sidebar.List as="nav" aria-label="Recent sessions">
          <Sidebar.Row
            onClick={() => setFolderOpen(!folderOpen)}
            aria-expanded={folderOpen}
            aria-controls={folderId}
            icon={<FolderIcon aria-hidden className="size-4" />}
          >
            {folder.name}
          </Sidebar.Row>
          <div id={folderId} hidden={!folderOpen} className="flex flex-col gap-0.5">
            {folder.sessions.map(row)}
          </div>
          {sessions.map(row)}
        </Sidebar.List>
      </div>
    </Sidebar.Root>
  );
}
