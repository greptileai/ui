import { Meter } from "@greptile/ui";

export function MonthlyUsage({ spent, budget }: { spent: number; budget: number }) {
  const share = spent / budget;
  return (
    <Meter
      label="Monthly usage"
      value={spent}
      max={budget}
      tone={share >= 1 ? "danger" : share >= 0.85 ? "warning" : "success"}
      description={`$${spent} of $${budget} budget used`}
    />
  );
}
