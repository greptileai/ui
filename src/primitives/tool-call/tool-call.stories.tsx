import type { Story } from "../../stories";
import { ToolCall } from "./tool-call";

export const Default: Story = {
  render: () => <ToolCall state="collapsed" title="4 actions" details="Read checkout, edit the form, add a summary, run checks." />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <ToolCall state="collapsed" title="4 actions" details="Read checkout, edit the form, add a summary, run checks." />
      <ToolCall state="running" title="Updating the payment form…" />
      <ToolCall state="complete" title="Simplified the form and updated feedback." />
      <ToolCall state="failed" title="The file changed." description="Refresh the file before retrying." />
    </div>
  ),
};
