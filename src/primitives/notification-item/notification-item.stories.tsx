import type { Story } from "../../stories";
import { NotificationItem } from "./notification-item";

function Examples() {
  return (
    <div className="grid max-w-sm gap-4">
      <NotificationItem href="#checkout" title="Checkout refresh is ready" detail="Studio Agent · 2 minutes ago" unread />
      <NotificationItem href="#checkout-read" title="Checkout refresh is ready" detail="Studio Agent · 2 minutes ago" />
    </div>
  );
}


export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid content-start gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Examples />
      </section>
      <section data-field-preview="Dark" className="grid content-start gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
