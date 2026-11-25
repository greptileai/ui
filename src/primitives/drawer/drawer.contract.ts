import type { Contract } from "../../contract";

export default {
  name: "Drawer",
  kind: "overlay",
  purpose:
    "A panel that slides in from the left or right edge for details or a secondary task, keeping the page in context.",
  useWhen: [
    "viewing or editing the details of an item picked from a list",
    "filters or settings that apply to the current page",
  ],
  avoidWhen: [
    { when: "a short task that should block the page", use: "Dialog" },
    { when: "confirming a destructive action", use: "ConfirmDialog" },
  ],
  example: `const [project, setProject] = useState<Project | null>(null);

<Drawer.Root open={project !== null} onOpenChange={(open) => !open && setProject(null)}>
  <Drawer.Content>
    <Drawer.Title>{project?.name}</Drawer.Title>
    <Drawer.Description>Owned by {project?.owner}</Drawer.Description>
    {/* details */}
    <Drawer.Footer>
      <Drawer.Close>Close</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>`,
} satisfies Contract;
