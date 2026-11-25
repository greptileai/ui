import type { Story } from "../../stories";
import { AgentActivity } from "./agent-activity";

export const Default: Story = { render: () => <AgentActivity title="Studio Agent" state="working" description="Updating checkout" /> };
export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <AgentActivity title="Studio Agent" state="idle" description="Ready for a task" />
      <AgentActivity title="Studio Agent" state="thinking" description="Planning the change" />
      <AgentActivity title="Studio Agent" state="working" description="Updating checkout" />
      <AgentActivity title="Studio Agent" state="waiting" description="Needs your answer" />
    </div>
  ),
};
