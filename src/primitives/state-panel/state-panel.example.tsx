import { Button, StatePanel } from "@greptile/ui";
import { FolderSimpleIcon } from "@phosphor-icons/react";

export function EmptyTasks({ onCreate }: { onCreate: () => void }) {
  return <StatePanel title="Your next idea starts here" description="Create a task to get started." icon={<FolderSimpleIcon className="size-4" />} action={<Button variant="primary" size="sm" onClick={onCreate}>Create a task</Button>} />;
}
