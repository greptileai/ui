import type { Story } from "../../stories";
import * as Menu from "../menu/menu";
import * as SplitButton from "./split-button";

function SendActions({
  children = "Steer",
  ...props
}: Pick<SplitButton.RootProps, "variant" | "size" | "disabled" | "defaultOpen"> & { children?: string }) {
  return (
    <SplitButton.Root {...props}>
      <SplitButton.Action>{children}</SplitButton.Action>
      <SplitButton.Trigger aria-label="Send options" />
      <Menu.Content align="end">
        <Menu.Item>Steer current run</Menu.Item>
        <Menu.Item>Queue for next run</Menu.Item>
      </Menu.Content>
    </SplitButton.Root>
  );
}

export const Variants: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-4">
      <SendActions variant="primary">Steer</SendActions>
      <SendActions variant="secondary">Queue</SendActions>
      <SendActions variant="outline">Steer</SendActions>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <SendActions size="compact">Compact</SendActions>
      <SendActions size="sm">Small</SendActions>
      <SendActions size="md">Medium</SendActions>
      <SendActions size="lg">Large</SendActions>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => <SendActions variant="primary" disabled />,
};

export const LongLabel: Story = {
  viewport: "mobile",
  render: () => <SendActions variant="outline">Queue this message after the current run finishes</SendActions>,
};

export const Open: Story = {
  render: () => <SendActions variant="primary" defaultOpen />,
};
