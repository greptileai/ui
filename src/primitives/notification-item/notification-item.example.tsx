import { NotificationItem } from "@greptile/ui";

export function TaskUpdate({ taskHref }: { taskHref: string }) {
  return <NotificationItem href={taskHref} title="Checkout refresh is ready" detail="Studio Agent · 2 minutes ago" unread />;
}
