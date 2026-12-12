import { Menu, SplitButton } from "@greptile/ui";

export function SendActions({ onSteer, onQueue }: { onSteer: () => void; onQueue: () => void }) {
  return (
    <SplitButton.Root variant="primary" size="compact">
      <SplitButton.Action onClick={onSteer}>Steer</SplitButton.Action>
      <SplitButton.Trigger aria-label="Send options" />
      <Menu.Content align="end">
        <Menu.Item onClick={onSteer}>Steer current run</Menu.Item>
        <Menu.Item onClick={onQueue}>Queue for next run</Menu.Item>
      </Menu.Content>
    </SplitButton.Root>
  );
}
