import { KanbanIcon, ListBulletsIcon } from "@phosphor-icons/react";
import type { Story } from "../../stories";
import * as SegmentedControl from "./segmented-control";

function Picker() {
  return (
    <SegmentedControl.Root aria-label="Task layout" defaultValue="list">
      <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

export const Default: Story = { render: () => <Picker /> };

function IconPicker() {
  return (
    <SegmentedControl.Root aria-label="Task layout, icons" defaultValue="list">
      <SegmentedControl.Item value="list" aria-label="List">
        <ListBulletsIcon aria-hidden className="size-4" />
      </SegmentedControl.Item>
      <SegmentedControl.Item value="board" aria-label="Board">
        <KanbanIcon aria-hidden className="size-4" />
      </SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}

export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="rounded-lg p-4 scheme-light">
        <h2 className="mb-4 text-caption text-field-muted">Light</h2>
        <div className="flex flex-wrap gap-4"><Picker /><IconPicker /></div>
      </section>
      <section data-field-preview="Dark" className="rounded-lg p-4 scheme-dark">
        <h2 className="mb-4 text-caption text-field-muted">Dark</h2>
        <div className="flex flex-wrap gap-4"><Picker /><IconPicker /></div>
      </section>
    </div>
  ),
};
