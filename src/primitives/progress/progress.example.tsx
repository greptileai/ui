import { Progress } from "@greptile/ui";

export function WorkspaceSetup({ completion }: { completion: number | null }) {
  return <Progress label="Preparing workspace" value={completion} />;
}
