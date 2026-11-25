import type { Meta, Story } from "../../stories";
import * as Menu from "./menu";

export default { title: "Menu", component: Menu.Root } satisfies Meta;

function Example({ items }: { items: string[] }) {
  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        {items.map((item) => (
          <Menu.Item key={item}>{item}</Menu.Item>
        ))}
        <Menu.Separator />
        <Menu.Item tone="danger">Delete</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Open: Story = { render: () => <Example items={["Duplicate", "Move", "Pin"]} /> };

export const LongContent: Story = {
  render: () => (
    <Example
      items={[
        "Move every open task in this project to the next milestone",
        ...Array.from({ length: 40 }, (_, i) => `Move to milestone ${i + 1}`),
      ]}
    />
  ),
};

export const NarrowViewport: Story = {
  render: () => <Example items={["Duplicate", "Move", "Pin"]} />,
  parameters: { viewport: { defaultViewport: "mobile" } },
};

/** The `tone` prop on Item. */
export const Tones: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Pin</Menu.Item>
        <Menu.Item tone="danger">Delete</Menu.Item>
        <Menu.Item disabled>Restore</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
};

export const Groups: Story = {
  render: () => (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Export</Menu.Trigger>
      <Menu.Content>
        <Menu.Group>
          <Menu.GroupLabel>This view</Menu.GroupLabel>
          <Menu.Item>Export as CSV</Menu.Item>
          <Menu.Item>Export as PDF</Menu.Item>
        </Menu.Group>
        <Menu.Separator />
        <Menu.Group>
          <Menu.GroupLabel>Whole project</Menu.GroupLabel>
          <Menu.Item>Export as CSV</Menu.Item>
          <Menu.Item>Export as PDF</Menu.Item>
        </Menu.Group>
      </Menu.Content>
    </Menu.Root>
  ),
};

/** The `align` prop: a trigger at the end of a row lines the menu up with its end edge. */
export const AlignEnd: Story = {
  render: () => (
    <div className="flex justify-end p-4">
      <Menu.Root defaultOpen>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item>Duplicate</Menu.Item>
          <Menu.Item>Pin</Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="danger">Delete</Menu.Item>
        </Menu.Content>
      </Menu.Root>
    </div>
  ),
};
