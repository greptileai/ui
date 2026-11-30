import type { Story } from "../../stories";
import * as Drawer from "./drawer";

function Example({ body, side = "right" }: { body: string; side?: "right" | "left" }) {
  return (
    <Drawer.Root defaultOpen side={side}>
      <Drawer.Trigger>Show details</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Website redesign</Drawer.Title>
          <Drawer.Description>Owned by Maya Chen</Drawer.Description>
        </Drawer.Header>
        <p className="text-body text-ink">{body}</p>
        <Drawer.Footer>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}

export const Open: Story = { render: () => <Example body="Refresh the marketing site for the spring launch." /> };

export const Left: Story = {
  render: () => <Example side="left" body="Refresh the marketing site for the spring launch." />,
};

export const LongContent: Story = {
  render: () => <Example body={"Refresh the marketing site for the spring launch. ".repeat(80)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="Refresh the marketing site for the spring launch." />,
  viewport: "mobile",
};

/** Figma's task details panel: the `sm` size, with the details in a list between the copy and the footer. */
export const Small: Story = {
  render: () => (
    <Drawer.Root defaultOpen>
      <Drawer.Trigger size="sm">Task details</Drawer.Trigger>
      <Drawer.Content size="sm">
        <Drawer.Header>
          <Drawer.Title>Task details</Drawer.Title>
          <Drawer.Description>Keep related work together in one place.</Drawer.Description>
        </Drawer.Header>
        <dl className="grid gap-2 text-micro">
          <div className="flex justify-between gap-2">
            <dt className="text-ink-muted">Status</dt>
            <dd>In progress</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-ink-muted">Assigned to</dt>
            <dd>Studio Agent</dd>
          </div>
        </dl>
        <Drawer.Footer>
          <Drawer.Close size="sm">Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  ),
};
