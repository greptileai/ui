import type { Meta, Story } from "../../stories";
import * as Drawer from "./drawer";

export default { title: "Drawer", component: Drawer.Root } satisfies Meta;

function Example({ body, side = "right" }: { body: string; side?: "right" | "left" }) {
  return (
    <Drawer.Root defaultOpen side={side}>
      <Drawer.Trigger>Show details</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Website redesign</Drawer.Title>
        <Drawer.Description>Owned by Maya Chen</Drawer.Description>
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
  parameters: { viewport: { defaultViewport: "mobile" } },
};
