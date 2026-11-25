import { RunMetrics } from "@greptile/ui";

export function Example() {
  return <RunMetrics state="complete" metrics={[{ label: "Elapsed", value: "4m 32s" }, { label: "Files changed", value: "3" }]} />;
}
