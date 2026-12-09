import { SegmentedControl } from "@greptile/ui";

export function LayoutPicker({ layout, onLayoutChange }: { layout: string; onLayoutChange: (layout: string) => void }) {
  return (
    <SegmentedControl.Root size="sm" aria-label="Task layout" value={layout} onValueChange={onLayoutChange}>
      <SegmentedControl.Item value="list">List</SegmentedControl.Item>
      <SegmentedControl.Item value="board">Board</SegmentedControl.Item>
    </SegmentedControl.Root>
  );
}
