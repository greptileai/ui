import { MinusIcon, PlayIcon, StopIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { StatusIndicator } from "./status-indicator";

export const Default: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <StatusIndicator label="Unread activity" />
      <StatusIndicator count={2} label="2 unread sessions" />
      <StatusIndicator icon={PlayIcon} tone="info" count={3} label="Working, 3 unread sessions" />
      <StatusIndicator icon={StopIcon} tone="danger" count={120} label="Stopped, 120 unread sessions" />
      <StatusIndicator icon={MinusIcon} count={0} label="Idle" />
    </div>
  ),
};
