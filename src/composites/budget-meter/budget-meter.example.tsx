import { BudgetMeter } from "@greptile/ui";

export function Example() {
  return (
    <BudgetMeter
      label="Monthly usage"
      value={72}
      description="$72 of $100 budget used"
      status="normal"
      resetLabel="Resets Dec 1"
    />
  );
}
