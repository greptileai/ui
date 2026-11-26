import type { Story } from "../../stories";
import { BudgetMeter } from "./budget-meter";

export const Tones: Story = {
  render: () => (
    <div className="grid gap-6">
      <BudgetMeter label="Monthly usage" value={72} description="$72 of $100 budget used" status="normal" resetLabel="Resets Dec 1" />
      <BudgetMeter label="Monthly usage" value={90} description="$90 of $100 budget used" status="near-limit" resetLabel="Resets Dec 1" />
      <BudgetMeter label="Monthly usage" value={118} description="$118 of $100 budget used" status="exceeded" resetLabel="Resets Dec 1" />
      <BudgetMeter label="Monthly usage" value={0} description="$0 of $100 budget used" status="normal" />
    </div>
  ),
};

export const LongMessage: Story = {
  render: () => (
    <div className="grid max-w-3xs gap-6">
      <BudgetMeter
        label="Code review usage across every repository in the organization"
        value={94}
        description="$4,700 of $5,000 budget used; new reviews pause when the budget runs out"
        status="near-limit"
        resetLabel="Resets on the first day of the next billing period"
      />
    </div>
  ),
};
