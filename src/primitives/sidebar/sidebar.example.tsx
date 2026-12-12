import { Sidebar } from "@greptile/ui";
import { ChatCircleIcon, NotePencilIcon } from "@phosphor-icons/react/ssr";
import { useId, useState } from "react";

const chat = <ChatCircleIcon aria-hidden className="size-4" />;

export function SessionsSidebar({ currentPath, sessions }: { currentPath: string; sessions: { id: string; title: string }[] }) {
  const [open, setOpen] = useState(true);
  const recentId = useId();

  return (
    <Sidebar.Root>
      <Sidebar.Header title="Code" />
      <Sidebar.Action href="/" icon={<NotePencilIcon aria-hidden className="size-4" />}>
        New session
      </Sidebar.Action>
      <Sidebar.SectionLabel expanded={open} onExpandedChange={setOpen} aria-controls={recentId}>
        Recent
      </Sidebar.SectionLabel>
      {open && (
        <div id={recentId}>
          <Sidebar.List as="nav" aria-label="Recent sessions">
            {sessions.map((session) => (
              <Sidebar.Row key={session.id} href={`/s/${session.id}`} icon={chat} current={currentPath === `/s/${session.id}`}>
                {session.title}
              </Sidebar.Row>
            ))}
          </Sidebar.List>
        </div>
      )}
    </Sidebar.Root>
  );
}
