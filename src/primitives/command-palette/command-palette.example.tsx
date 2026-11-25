import { CommandPalette } from "@greptile/ui";

export function WorkspaceCommands({ onCreate, onSettings }: { onCreate: () => void; onSettings: () => void }) {
  return <CommandPalette commands={[{ id: "create", label: "Create a task", run: onCreate }, { id: "settings", label: "Open workspace settings", run: onSettings }]} />;
}
