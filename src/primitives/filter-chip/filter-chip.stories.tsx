import { useState } from "react";
import type { Story } from "../../stories";
import { FilterChip } from "./filter-chip";

function VariantsRow() {
  const [showRemovable, setShowRemovable] = useState(true);
  return (
    <div className="flex flex-wrap items-start gap-3">
      <FilterChip label="Assigned to me" />
      <FilterChip label="Open tasks" defaultPressed />
      {showRemovable && <FilterChip label="Needs review" removeLabel="Remove Needs review filter" onRemove={() => setShowRemovable(false)} />}
    </div>
  );
}

export const Variants: Story = { render: () => <VariantsRow /> };
export const Sizes: Story = { render: () => <FilterChip label="Assigned to me" /> };
export const Disabled: Story = { render: () => <FilterChip label="Assigned to me" disabled /> };
export const LongLabel: Story = { render: () => <div className="w-3xs"><FilterChip label="Assigned to a member of the documentation and infrastructure teams" /></div> };
