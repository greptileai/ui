import type { Story } from "../../stories";
import { Badge } from "./badge";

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

export const LongMessage: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Badge tone="warning">Waiting on legal review before the contract can be renewed</Badge>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Badge tone="info">Draft</Badge>
      <Badge tone="info" size="sm">
        3
      </Badge>
    </div>
  ),
};

export const OutlinedAndWrapped: Story = {
  render: () => (
    <div className="flex max-w-3xs flex-col items-start gap-2">
      <Badge tone="success" variant="outlined">In progress</Badge>
      <Badge tone="warning" variant="outlined" wrap>
        Waiting on legal review before the contract can be renewed
      </Badge>
    </div>
  ),
};
