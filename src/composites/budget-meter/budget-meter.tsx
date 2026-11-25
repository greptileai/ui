import { Progress } from "../../primitives/progress/progress";

const statuses = {
  normal: { tone: "success", label: "Within budget" },
  "near-limit": { tone: "warning", label: "Approaching limit" },
  exceeded: { tone: "danger", label: "Limit reached" },
} as const;

export type BudgetMeterProps = {
  label: string;
  /** Budget used as a percentage, including amounts above 100. */
  value: number;
  description: string;
  status: keyof typeof statuses;
  resetLabel?: string;
};

/**
 * Shows monthly or periodic usage against a budget with the shared segmented Progress component.
 *
 * Use when:
 * - showing a quota or budget alongside app-defined warning and limit states
 * - pairing measured usage with a readable amount and an optional reset date
 *
 * @kind layout
 */
export function BudgetMeter({ label, value, description, status, resetLabel }: BudgetMeterProps) {
  const { tone, label: statusLabel } = statuses[status];
  return (
    <Progress
      label={label}
      value={value}
      description={description}
      tone={tone}
      caption={<><span>{statusLabel}</span>{resetLabel && <span>{resetLabel}</span>}</>}
    />
  );
}
