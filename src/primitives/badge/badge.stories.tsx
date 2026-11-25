import type { Meta, Story } from "../../stories";
import { Badge } from "./badge";

export default { title: "Badge", component: Badge } satisfies Meta;

export const Tones: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Badge>Paused</Badge>
      <Badge tone="info">In review</Badge>
      <Badge tone="success">Paid</Badge>
      <Badge tone="warning">Due soon</Badge>
      <Badge tone="danger">Overdue</Badge>
    </div>
  ),
};

export const Neutral: Story = { render: () => <Badge>Draft</Badge> };

export const Info: Story = { render: () => <Badge tone="info">In review</Badge> };

export const Success: Story = { render: () => <Badge tone="success">Paid</Badge> };

export const Warning: Story = { render: () => <Badge tone="warning">Due soon</Badge> };

export const Danger: Story = { render: () => <Badge tone="danger">Overdue</Badge> };

export const LongMessage: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Badge tone="warning">Waiting on legal review before the contract can be renewed</Badge>
    </div>
  ),
};
