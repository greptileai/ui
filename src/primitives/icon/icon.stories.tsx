import { ArrowRightIcon, BellIcon, CheckCircleIcon, InfoIcon } from "@phosphor-icons/react/ssr";
import type { Story } from "../../stories";
import { Icon } from "./icon";

export const Default: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-4 text-ink-muted">
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="xs" /> Extra small
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="sm" /> Small
        </span>
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="sm-md" /> Small–medium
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
        <span className="inline-flex items-center gap-2">
          <Icon icon={InfoIcon} size="2xl" /> 2XL
        </span>
        <span className="inline-flex items-center gap-2 text-heading">
          <Icon icon={InfoIcon} size="inherit" /> Inherit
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
        <span className="inline-flex items-center gap-2">
          <Icon icon={CheckCircleIcon} tone="accent" /> Accent
        </span>
      </div>
      <div className="flex max-w-16 items-center gap-2">
        <Icon icon={ArrowRightIcon} mirrored shrink={false} /> Mirrored
      </div>
    </div>
  ),
};

export const NotificationCount: Story = {
  render: () => (
    <div className="flex items-center gap-6 p-4">
      <Icon icon={BellIcon} badgeCount={0} />
      <Icon icon={BellIcon} badgeCount={2} />
      <Icon icon={BellIcon} badgeCount={24} />
      <Icon icon={BellIcon} badgeCount={120} />
    </div>
  ),
  play: async (page) => {
    await page.evaluate(() => document.documentElement.style.setProperty("--ui-text-scale", "1.5"));
    for (const count of ["2", "24", "99+"]) {
      const fits = await page.getByText(count, { exact: true }).evaluate((badge) => {
        const rect = badge.getBoundingClientRect();
        const text = document.createRange();
        text.selectNodeContents(badge);
        return rect.height >= parseFloat(getComputedStyle(badge).fontSize) && rect.width >= text.getBoundingClientRect().width;
      });
      if (!fits) throw new Error(`Count ${count} does not fit the badge at 150% text size`);
    }
  },
};
