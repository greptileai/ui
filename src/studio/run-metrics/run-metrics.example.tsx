import { RunMetrics } from "@greptile/ui/studio";

export function Example() {
  return <RunMetrics state="complete" metrics={[{ label: "Elapsed", value: "4m 32s" }, { label: "Files changed", value: "3" }]} />;
}
