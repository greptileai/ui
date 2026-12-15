import { BellIcon, CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { Button, Icon } from "@greptile/ui";

export function SavedStatus() {
  return (
    <span className="inline-flex items-center gap-2">
      <Icon icon={CheckCircleIcon} tone="success" />
      Saved
    </span>
  );
}

export function Notifications() {
  return (
    <Button size="icon" aria-label="Notifications (2 unread)">
      <Icon icon={BellIcon} badgeCount={2} />
    </Button>
  );
}
