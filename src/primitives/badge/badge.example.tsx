import { Badge } from "@greptile/ui";

export function InvoiceStatus({ status }: { status: "draft" | "paid" | "overdue" }) {
  if (status === "paid") return <Badge tone="success">Paid</Badge>;
  if (status === "overdue") return <Badge tone="danger">Overdue</Badge>;
  return <Badge>Draft</Badge>;
}
