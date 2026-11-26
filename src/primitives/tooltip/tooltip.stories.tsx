import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Tooltip, type TooltipProps } from "./tooltip";

function Example({ content }: Pick<TooltipProps, "content">) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Tooltip content={content} defaultOpen>
        <Button variant="ghost" size="sm">
          Share
        </Button>
      </Tooltip>
    </div>
  );
}

export const Open: Story = { render: () => <Example content="Copies a link to this project" /> };

export const LongContent: Story = {
  render: () => (
    <Example content="Copies a link to this project. Anyone in the workspace who opens it sees the project, its tasks, and their history." />
  ),
};

export const NarrowViewport: Story = {
  render: () => <Example content="Copies a link to this project" />,
  viewport: "mobile",
};

/** A keyboard shortcut hint, written into the label as Studio shows it. */
export const Shortcut: Story = { render: () => <Example content="New task · N" /> };
