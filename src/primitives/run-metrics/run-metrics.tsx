import { AgentActivity } from "../agent-activity/agent-activity";

export type RunMetricsProps = {
  state: "live" | "complete";
  metrics: readonly { label: string; value: string }[];
};

/**
 * A compact summary of metrics the agent can surface for a run in its chat.
 *
 * Use when:
 * - showing app-supplied elapsed time, changed files, estimated cost, or similar figures
 * - preserving the final metrics after a run completes
 *
 * @kind layout
 */
export function RunMetrics({ state, metrics }: RunMetricsProps) {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <AgentActivity title="Run metrics" state={state === "live" ? "working" : "complete"} statusLabel={state === "live" ? "Live" : undefined} />
      <dl className="grid gap-1 text-body">
        {metrics.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-3">
            <dt className="min-w-0 text-ink-muted wrap-anywhere">{label}</dt>
            <dd className="min-w-0 text-ink tabular-nums wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
