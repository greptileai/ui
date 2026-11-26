import type { Story } from "../../stories";
import { AgentCard } from "./agent-card";

export const Default: Story = {
  render: () => <AgentCard title="Updated checkout" description="Three files changed." status="Done" />,
};
