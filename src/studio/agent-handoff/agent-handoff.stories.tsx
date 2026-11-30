import type { Story } from "../../stories";
import { AgentHandoff } from "./agent-handoff";

export const Default: Story = {
  render: () => <AgentHandoff state="delegated" title="Handed to Review Agent" />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <AgentHandoff state="delegated" title="Handed to Review Agent" description="Implementation and review stay in one conversation." />
      <AgentHandoff state="parallel" title="2 agents working in parallel" description="Updating the form and checking the new flow." />
      <AgentHandoff state="complete" title="Handed to Review Agent" description="Review complete · no blockers" />
    </div>
  ),
};
