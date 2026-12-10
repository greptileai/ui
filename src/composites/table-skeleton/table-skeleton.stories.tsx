import type { Story } from "../../stories";
import { TableSkeleton } from "./table-skeleton";

export const Default: Story = {
  render: () => (
    <TableSkeleton
      label="Environments"
      columns={["Environment", "Status", { label: "Last 30 days", align: "end" }, { label: "Actions", align: "end" }]}
    />
  ),
};
