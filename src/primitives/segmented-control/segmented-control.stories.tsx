import { KanbanIcon, ListBulletsIcon } from "@phosphor-icons/react/ssr";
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

export const Small: Story = {
  render: () => (
    <SegmentedControl.Root size="sm" aria-label="Message delivery" defaultValue="queue">
      <SegmentedControl.Item value="send">Send now</SegmentedControl.Item>
      <SegmentedControl.Item value="queue">Queue</SegmentedControl.Item>
    </SegmentedControl.Root>
  ),
};

/** Each icon-only option is named with `aria-label`, which screen readers read in place of the icon. */
export const Icons: Story = {
  render: () => (
    <SegmentedControl.Root aria-label="Task layout" defaultValue="board">
      <SegmentedControl.Item value="list" aria-label="List">
        <ListBulletsIcon aria-hidden className="size-4" />
      </SegmentedControl.Item>
      <SegmentedControl.Item value="board" aria-label="Board">
        <KanbanIcon aria-hidden className="size-4" />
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
