import { useId, useState } from "react";
import type { Story } from "../../stories";
import { FilterChip } from "./filter-chip";

/** Removing a chip moves focus to the next one, or the one before, as FilterChip's `onRemove` asks. */
function VariantsRow() {
  const id = useId();
  const [removable, setRemovable] = useState(["Needs review", "Has comments"]);
  const chipId = (label: string) => `${id}${label.replaceAll(" ", "-")}`;
  function remove(label: string) {
    const index = removable.indexOf(label);
    const rest = removable.filter((other) => other !== label);
    const next = rest[index] ?? rest[index - 1] ?? "Open tasks";
    setRemovable(rest);
    requestAnimationFrame(() => document.getElementById(chipId(next))?.focus());
  }
  return (
    <div className="flex flex-wrap items-start gap-3">
      <FilterChip label="Assigned to me" />
      <FilterChip id={chipId("Open tasks")} label="Open tasks" defaultPressed />
      {removable.map((label) => (
        <FilterChip
          key={label}
          id={chipId(label)}
          label={label}
          defaultPressed={label === "Has comments"}
          removeLabel={`Remove ${label} filter`}
          onRemove={() => remove(label)}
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
