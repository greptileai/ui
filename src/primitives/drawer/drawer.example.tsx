import { Drawer } from "@greptile/ui";

type Project = { name: string; owner: string; summary: string };

/** Open while `project` is set, such as after a row's "View details" button. */
export function ProjectDetails({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Drawer.Root open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>{project?.name}</Drawer.Title>
          <Drawer.Description>Owned by {project?.owner}</Drawer.Description>
        </Drawer.Header>
        <p className="text-body text-ink">{project?.summary}</p>
        <Drawer.Footer>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}
