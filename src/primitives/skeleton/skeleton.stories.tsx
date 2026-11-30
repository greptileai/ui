import type { Story } from "../../stories";
import { Skeleton } from "./skeleton";

export const Default: Story = {
  render: () => (
    <section aria-label="Comment" aria-busy="true" className="max-w-sm">
      <Skeleton />
    </section>
  ),
};

export const Card: Story = {
  render: () => (
    <section aria-label="Task details" aria-busy="true" className="max-w-sm">
      <Skeleton variant="card" />
    </section>
  ),
};
