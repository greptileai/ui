import { useState } from "react";
import type { Story } from "../../stories";
import { FilterChip } from "./filter-chip";

function VariantsRow() {
  const [removable, setRemovable] = useState(["Needs review", "Has comments"]);
  return (
    <div className="flex flex-wrap items-start gap-3">
      <FilterChip label="Assigned to me" />
      <FilterChip label="Open tasks" defaultPressed />
      {removable.map((label) => (
        <FilterChip
          key={label}
          label={label}
          defaultPressed={label === "Has comments"}
          removeLabel={`Remove ${label} filter`}
          onRemove={() => setRemovable((labels) => labels.filter((other) => other !== label))}
        />
      ))}
    </div>
  );
}

export const Variants: Story = { render: () => <VariantsRow /> };
export const Sizes: Story = { render: () => <FilterChip label="Assigned to me" /> };
export const Disabled: Story = {
  render: () => (
    <div className="flex flex-wrap items-start gap-3">
      <FilterChip label="Assigned to me" disabled />
      <FilterChip label="Open tasks" defaultPressed disabled removeLabel="Remove Open tasks filter" onRemove={() => {}} />
    </div>
  ),
};
export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <FilterChip label="Assigned to a member of the documentation and infrastructure teams" defaultPressed removeLabel="Remove team filter" onRemove={() => {}} />
    </div>
  ),
};
