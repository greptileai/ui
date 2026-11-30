import type { Story } from "../../stories";
import { Breadcrumb } from "./breadcrumb";

export const Default: Story = {
  render: () => (
    <Breadcrumb
      ancestors={[
        { href: "#studio", label: "Studio" },
        { href: "#checkout", label: "Checkout" },
      ]}
      current="Task details"
    />
  ),
};

export const Collapsed: Story = {
  render: () => (
    <Breadcrumb
      ancestors={[
        { href: "#studio", label: "Studio" },
        { href: "#projects", label: "Projects" },
        { href: "#checkout", label: "Checkout" },
      ]}
      current="Task details"
      collapse
    />
  ),
};

export const LongLabels: Story = {
  render: () => (
    <Breadcrumb
      ancestors={[
        { href: "#studio", label: "Studio" },
        { href: "#workspace", label: "Payments platform migration workspace" },
        { href: "#checkout", label: "Checkout and subscription billing" },
      ]}
      current="Retry failed card payments before cancelling the subscription"
    />
  ),
  viewport: "mobile",
};
