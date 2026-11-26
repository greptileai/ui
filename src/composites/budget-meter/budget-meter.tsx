import { Progress } from "../../primitives/progress/progress";

const statuses = {
  normal: { tone: "success", label: "Within budget" },
  "near-limit": { tone: "warning", label: "Approaching limit" },
  exceeded: { tone: "danger", label: "Limit reached" },
} as const;

export type BudgetMeterProps = {
  /** What's being spent, such as "Monthly usage". */
  label: string;
  /** Budget used, as a percentage. Above 100 is allowed; the bar stays full. */
  value: number;
  /** The amount in words, such as "$72 of $100 budget used". Screen readers read it as the bar's description. */
  description: string;
  /** Where spend stands, decided by the app: `normal`, `near-limit` or `exceeded`. Sets the fill's color and the status under the bar. */
  status: keyof typeof statuses;
  /**
   * When the budget starts over, such as "Resets Dec 1", shown opposite the status.
   * @default undefined
   */
  resetLabel?: string;
};

/**
 * Spend against a budget for a period, such as a month, with its status (Within budget, Approaching limit, Limit reached) and when it resets.
 *
 * Use when:
 * - showing usage against a spending budget, such as on a billing or settings page
 *
 * Don't use when:
 * - a task's progress toward done: use Progress
 * - a limit that isn't a budget, or a status in other words: use Progress
 *
 * @kind feedback
 */
export function BudgetMeter({ label, value, description, status, resetLabel }: BudgetMeterProps) {
  const { tone, label: statusLabel } = statuses[status];
  return (
    <Progress
      label={label}
      value={value}
      description={description}
      tone={tone}
      caption={
        <>
          <span>{statusLabel}</span>
          {resetLabel && <span>{resetLabel}</span>}
        </>
      }
    />
  );
}
