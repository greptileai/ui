import type { Story } from "../../stories";
import { BudgetMeter } from "./budget-meter";

function Examples() {
  return (
    <div className="grid gap-5">
      <BudgetMeter label="Monthly usage" value={72} description="$72 of $100 budget used" status="normal" resetLabel="Resets Dec 1" />
      <BudgetMeter label="Monthly usage" value={90} description="$90 of $100 budget used" status="near-limit" resetLabel="Resets Dec 1" />
      <BudgetMeter label="Monthly usage" value={118} description="$118 of $100 budget used" status="exceeded" resetLabel="Resets Dec 1" />
    </div>
  );
}

export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-budget-preview="Light" className="p-4">
        <h2 data-budget-preview-label="" className="mb-4">Light</h2>
        <Examples />
      </section>
      <section data-budget-preview="Dark" className="p-4">
        <h2 data-budget-preview-label="" className="mb-4">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
