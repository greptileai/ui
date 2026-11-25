import type { Story } from "../../stories";
import * as Menu from "./menu";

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
  viewport: "mobile",
};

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

function StudioMenu() {
  return (
    <Menu.Root defaultOpen>
      <Menu.Trigger>Task actions</Menu.Trigger>
      <Menu.Content>
        <Menu.Item>Open in new tab</Menu.Item>
        <Menu.Item>Duplicate</Menu.Item>
        <Menu.Item>Move to project</Menu.Item>
        <Menu.Item>Archive task</Menu.Item>
        <Menu.Item tone="danger">Delete task</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  );
}

export const Studio: Story = { render: () => <StudioMenu /> };
