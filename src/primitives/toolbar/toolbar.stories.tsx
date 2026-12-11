import type { Story } from "../../stories";
import * as Toolbar from "./toolbar";

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      <Toolbar.Root aria-label="Text actions">
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Bold
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Italic
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="outline" size="sm">
          Code
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
      <Toolbar.Root orientation="vertical" gap="none" aria-label="Harnesses">
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Claude Code
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Codex
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-3">
      <Toolbar.Root aria-label="Compact actions">
        <Toolbar.ToolbarButton variant="ghost" size="compact">
          Compact
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="ghost" size="compact">
          Action
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
      <Toolbar.Root aria-label="Small actions">
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Small
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Action
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
      <Toolbar.Root aria-label="Medium actions">
        <Toolbar.ToolbarButton variant="ghost" size="md">
          Medium
        </Toolbar.ToolbarButton>
        <Toolbar.ToolbarButton variant="ghost" size="md">
          Action
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <Toolbar.Root aria-label="Actions with disabled item">
      <Toolbar.ToolbarButton variant="ghost" size="sm">
        Active
      </Toolbar.ToolbarButton>
      <Toolbar.ToolbarButton variant="ghost" size="sm" disabled>
        Unavailable
      </Toolbar.ToolbarButton>
    </Toolbar.Root>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="max-w-3xs">
      <Toolbar.Root orientation="vertical" gap="none" aria-label="Long labels">
        <Toolbar.ToolbarButton variant="ghost" size="sm">
          Switch to a very long harness name that might wrap in a narrow picker
        </Toolbar.ToolbarButton>
      </Toolbar.Root>
    </div>
  ),
};
