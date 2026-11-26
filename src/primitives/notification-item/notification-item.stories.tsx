import type { Story } from "../../stories";
import { NotificationItem } from "./notification-item";

export const Default: Story = {
  render: () => (
    <div className="grid max-w-sm gap-2">
      <NotificationItem href="#checkout" title="Checkout refresh is ready" detail="Studio Agent · 2 minutes ago" unread />
      <NotificationItem href="#checkout-read" title="Checkout refresh is ready" detail="Studio Agent · 2 minutes ago" />
      <NotificationItem
        href="#migration"
        title="The billing migration finished, and 3 of the 214 invoices need a second look before they're sent"
        detail="Studio Agent · Yesterday at 4:12 PM"
        unread
      />
    </div>
  ),
};
