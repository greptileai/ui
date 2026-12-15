import { MinusIcon, PlayIcon, StopIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { StatusIndicator } from "./status-indicator";

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <StatusIndicator label="Unread activity" />
      <StatusIndicator count={2} label="2 unread sessions" />
      <StatusIndicator count={3} pill label="3 unread sessions" />
      <StatusIndicator count={120} pill label="120 unread sessions" />
      <StatusIndicator icon={PlayIcon} tone="info" label="Working" />
      <StatusIndicator icon={StopIcon} tone="danger" label="Stopped" />
      <StatusIndicator icon={MinusIcon} label="Idle" />
    </div>
  ),
};
