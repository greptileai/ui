import { StatusIndicator } from "@greptile/ui";
import { PlayIcon } from "@phosphor-icons/react/ssr";

export function SessionIndicators() {
  return (
    <span className="inline-flex items-center gap-2">
      Session
      <StatusIndicator icon={PlayIcon} tone="info" label="Working" />
      <StatusIndicator count={2} pill label="2 unread sessions" />
    </span>
  );
}
