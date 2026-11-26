import type { Story } from "../../stories";
import { ActivityTimeline, type ActivityTimelineProps } from "./activity-timeline";

function Example({ outcome }: { outcome: "working" | "complete" | "failed" }) {
  const steps: ActivityTimelineProps["steps"] = [
    { id: "read", title: "Read the project", state: "complete" },
    { id: "update", title: "Update checkout", state: "complete" },
    { id: "checks", title: "Run checks", state: outcome },
    { id: "pull-request", title: "Open a pull request", state: outcome === "complete" ? "complete" : "idle" },
  ];
  return <ActivityTimeline steps={steps} />;
}

export const Default: Story = { render: () => <Example outcome="working" /> };
export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Example outcome="working" />
      <Example outcome="complete" />
      <Example outcome="failed" />
    </div>
  ),
};
