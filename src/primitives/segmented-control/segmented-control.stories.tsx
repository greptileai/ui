import type { Story } from "../../stories";
import * as SegmentedControl from "./segmented-control";

export const Default: Story = {
  render: () => (
    <SegmentedControl.Root aria-label="Task layout" defaultValue="list">
      <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
};

function ListIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinecap="round">
      <path d="M5.5 4h8M5.5 8h8M5.5 12h8M2.5 4h.01M2.5 8h.01M2.5 12h.01" />
    </svg>
  );
}

function BoardIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="2" strokeLinecap="round">
      <path d="M3 3v10M8 3v6M13 3v8" />
    </svg>
  );
}

/** Each icon-only option is named with `aria-label`, which screen readers read in place of the icon. */
export const Icons: Story = {
  render: () => (
    <SegmentedControl.Root aria-label="Task layout" defaultValue="board">
      <SegmentedControl.Item value="list" aria-label="List">
        <ListIcon />
      </SegmentedControl.Item>
      <SegmentedControl.Item value="board" aria-label="Board">
        <BoardIcon />
      </SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <SegmentedControl.Root aria-label="Chart range" defaultValue="week">
        <SegmentedControl.Item value="day">Day</SegmentedControl.Item>
        <SegmentedControl.Item value="week">Week</SegmentedControl.Item>
        <SegmentedControl.Item value="month" disabled>
          Month
        </SegmentedControl.Item>
      </SegmentedControl.Root>
      <SegmentedControl.Root aria-label="Task layout" defaultValue="list" disabled>
        <SegmentedControl.Item value="list">List</SegmentedControl.Item>
        <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
      </SegmentedControl.Root>
    </div>
  ),
};

/** On a phone, options that don't fit wrap to a second row, and the selection still lands on the checked one. */
export const LongLabels: Story = {
  viewport: "mobile",
  render: () => (
    <SegmentedControl.Root aria-label="Group tasks by" defaultValue="milestone">
      <SegmentedControl.Item value="status">Status</SegmentedControl.Item>
      <SegmentedControl.Item value="assignee">Assignee</SegmentedControl.Item>
      <SegmentedControl.Item value="priority">Priority</SegmentedControl.Item>
      <SegmentedControl.Item value="milestone">Milestone</SegmentedControl.Item>
      <SegmentedControl.Item value="due-date">Due date</SegmentedControl.Item>
      <SegmentedControl.Item value="none">No grouping</SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
};
