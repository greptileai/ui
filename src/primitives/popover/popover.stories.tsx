import type { ReactNode } from "react";
import type { Meta, Story } from "../../stories";
import * as Popover from "./popover";

export default { title: "Popover", component: Popover.Root } satisfies Meta;

type Placement = { side?: "top" | "right" | "bottom" | "left"; align?: "start" | "center" | "end" };

function Example({ body, side, align }: { body: string } & Placement) {
  return (
    <Popover.Root defaultOpen>
      <Popover.Trigger>Due date</Popover.Trigger>
      <Popover.Content side={side} align={align}>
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
  parameters: { viewport: { defaultViewport: "mobile" } },
};

/** Placement stories center the trigger so the popover has room on every side. */
function Centered({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center p-4">{children}</div>;
}

export const Top: Story = {
  render: () => (
    <Centered>
      <Example side="top" body="Opens above the trigger, and below it if there's no room." />
    </Centered>
  ),
};

export const Left: Story = {
  render: () => (
    <Centered>
      <Example side="left" body="Opens to the left of the trigger." />
    </Centered>
  ),
};

export const Right: Story = {
  render: () => (
    <Centered>
      <Example side="right" body="Opens to the right of the trigger." />
    </Centered>
  ),
};

export const AlignStart: Story = {
  render: () => (
    <Centered>
      <Example align="start" body="Lines up with the trigger's start edge." />
    </Centered>
  ),
};

export const AlignEnd: Story = {
  render: () => (
    <Centered>
      <Example align="end" body="Lines up with the trigger's end edge." />
    </Centered>
  ),
};
