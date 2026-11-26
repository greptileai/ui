import { AgentActivity } from "../agent-activity/agent-activity";

export type RunMetricsProps = {
  /** `live` while the run goes on, `complete` after it ends. Screen readers announce the change; the figures stay quiet. */
  state: "live" | "complete";
  /**
   * The figures, in order, as the app formats them: `{ label: "Elapsed", value: "4m 32s" }`. Each label is
   * different, since it names its figure.
   */
  metrics: readonly { label: string; value: string }[];
};

/**
 * A run's figures inside a conversation, such as elapsed time, files changed and estimated cost, under a status line
 * that reads Live while the run goes on and Complete after it ends.
 *
 * Use when:
 * - showing figures the app supplies for an agent's run, such as elapsed time, changed files or estimated cost
 * - keeping a run's final figures in the conversation after it ends
 *
 * Don't use when:
 * - a status without figures: use AgentActivity
 *
 * @kind layout
 */
export function RunMetrics({ state, metrics }: RunMetricsProps) {
  return (
    <div className="grid w-full max-w-sm gap-2">
      <AgentActivity
        title="Run metrics"
        state={state === "live" ? "working" : "complete"}
        statusLabel={state === "live" ? "Live" : undefined}
        live
      />
      <dl className="grid gap-1 text-body">
        {metrics.map(({ label, value }) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-3">
            <dt className="min-w-0 text-ink-muted wrap-anywhere">{label}</dt>
            <dd className="ml-auto min-w-0 text-ink tabular-nums wrap-anywhere">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
