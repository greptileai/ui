import { Menu, Sidebar } from "@greptile/ui";
import { NotePencilIcon } from "@phosphor-icons/react/ssr";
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
  const recentId = useId();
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
      <Sidebar.Action href="/" icon={<NotePencilIcon aria-hidden className="size-3.5" />}>
        New session
      </Sidebar.Action>
      <Sidebar.SectionLabel expanded={open} onExpandedChange={setOpen} aria-controls={recentId}>
        Recent
      </Sidebar.SectionLabel>
      <div id={recentId} hidden={!open}>
        <Sidebar.List as="nav" aria-label="Recent sessions">
          <Sidebar.Folder label={folder.name}>{folder.sessions.map(row)}</Sidebar.Folder>
          {sessions.map(row)}
        </Sidebar.List>
      </div>
    </Sidebar.Root>
  );
}
