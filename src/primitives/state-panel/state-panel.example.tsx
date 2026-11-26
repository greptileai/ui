import { Button, StatePanel } from "@greptile/ui";

function FolderIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M2 3.5h4l1.5 1.5H14v7.5H2Z" />
    </svg>
  );
}

export function EmptyTasks({ onCreate }: { onCreate: () => void }) {
  return (
    <StatePanel
      title="Your next idea starts here"
      description="Create a task to get started."
      icon={<FolderIcon />}
      action={
        <Button variant="primary" size="sm" onClick={onCreate}>
          Create a task
        </Button>
      }
    />
  );
}
