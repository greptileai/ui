import type { Meta, Story } from "../../stories";
import { Button } from "./button";

export default { title: "Button", component: Button } satisfies Meta;

export const Variants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Button variant="primary">Save</Button>
      <Button variant="secondary">Cancel</Button>
      <Button variant="danger">Delete</Button>
      <Button variant="ghost">More</Button>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Button variant="primary" disabled>
      Save
    </Button>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-16">
      <Button>Export every project and its full history as a spreadsheet</Button>
    </div>
  ),
};
