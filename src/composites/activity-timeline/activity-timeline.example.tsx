import { ActivityTimeline } from "@greptile/ui";

export function Example() {
  return <ActivityTimeline steps={[{ id: "read", title: "Read the project", state: "complete" }, { id: "checks", title: "Run checks", state: "working" }]} />;
}
