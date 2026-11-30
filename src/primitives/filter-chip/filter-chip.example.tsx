import { FilterChip } from "@greptile/ui";

export function AssignmentFilter({
  active,
  onChange,
  onRemove,
}: {
  active: boolean;
  onChange: (active: boolean) => void;
  onRemove: () => void;
}) {
  return (
    <FilterChip
      label="Assigned to me"
      pressed={active}
      onPressedChange={onChange}
      onRemove={onRemove}
      removeLabel="Remove Assigned to me filter"
    />
  );
}
