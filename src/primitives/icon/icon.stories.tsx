import { CheckCircleIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { Icon } from "./icon";

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-ink-muted">
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="sm" /> Small
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} /> Medium
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="lg" /> Large
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="xl" /> Extra large
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="ink" /> Ink
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="muted" /> Muted
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="info" /> Info
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="success" weight="bold" /> Success
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="warning" /> Warning
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="danger" /> Danger
        </span>
      </div>
    </div>
  ),
};
