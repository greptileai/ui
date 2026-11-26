import { Breadcrumb } from "@greptile/ui";

export function TaskBreadcrumb() {
  return (
    <Breadcrumb
      ancestors={[
        { href: "/", label: "Studio" },
        { href: "/checkout", label: "Checkout" },
      ]}
      current="Task details"
    />
  );
}
