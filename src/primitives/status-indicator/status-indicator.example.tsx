import { StatusIndicator } from "@greptile/ui";
import { PlayIcon } from "@phosphor-icons/react/ssr";

export function SessionIndicators() {
  return (
    <span className="inline-flex items-center gap-2">
      Session
      <StatusIndicator icon={PlayIcon} tone="info" count={2} label="Working, 2 unread sessions" />
    </span>
  );
}
