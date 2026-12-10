import { TableSkeleton } from "@greptile/ui";

export function EnvironmentsTableLoading() {
  return (
    <TableSkeleton
      label="Environments"
      columns={["Environment", "Status", { label: "Actions", align: "end" }]}
    />
  );
}
