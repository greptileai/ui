import type { Story } from "../../stories";
import * as Popover from "./popover";

function Example({ body }: { body: string }) {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger>Due date</Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Due date</Popover.Title>
        <Popover.Description>{body}</Popover.Description>
        <div className="flex justify-end gap-2">
          <Popover.Close>Cancel</Popover.Close>
          <Popover.Close variant="primary">Save</Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}

export const Open: Story = { render: () => <Example body="Everyone on the project sees this date." /> };

export const LongContent: Story = {
  render: () => <Example body={"Everyone on the project sees this date and gets a reminder the day before. ".repeat(30)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="Everyone on the project sees this date and gets a reminder the day before." />,
  viewport: "mobile",
};

export const LoadingTrigger: Story = {
  render: () => (
    <Popover.Root>
      <Popover.Trigger loading>Saving model</Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Model</Popover.Title>
      </Popover.Content>
    </Popover.Root>
  ),
};
