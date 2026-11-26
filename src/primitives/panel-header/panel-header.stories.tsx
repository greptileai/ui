import type { Story } from "../../stories";
import { Button } from "../button/button";
import { PanelHeader } from "./panel-header";

export const Default: Story = {
  render: () => (
    <div className="grid max-w-sm gap-6">
      <PanelHeader title="Changes" />
      <PanelHeader
        title="Changes"
        actions={
          <Button variant="ghost" size="compact">
            View all
          </Button>
        }
      />
    </div>
  ),
};

export const LongTitle: Story = {
  viewport: "mobile",
  render: () => (
    <div className="max-w-3xs">
      <PanelHeader
        title="Pull requests waiting on a review from the platform team"
        actions={
          <>
            <Button variant="ghost" size="compact">
              Filter
            </Button>
            <Button variant="ghost" size="compact">
              View all
            </Button>
          </>
        }
      />
    </div>
  ),
};
