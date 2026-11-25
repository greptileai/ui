import type { ReactNode } from "react";
import type { Meta, Story } from "../../stories";
import { Button } from "../button/button";
import { Tooltip, type TooltipProps } from "./tooltip";

export default { title: "Tooltip", component: Tooltip } satisfies Meta;

/** Centers the trigger so the tooltip has room on every side. */
function Centered({ children }: { children: ReactNode }) {
  return <div className="flex min-h-screen items-center justify-center p-4">{children}</div>;
}

function Example({ content, side }: Pick<TooltipProps, "content" | "side">) {
  return (
    <Centered>
      <Tooltip content={content} side={side} defaultOpen>
        <Button variant="ghost" size="sm">
          Share
        </Button>
      </Tooltip>
    </Centered>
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
  parameters: { viewport: { defaultViewport: "mobile" } },
};

export const Bottom: Story = { render: () => <Example side="bottom" content="Copies a link to this project" /> };

export const Left: Story = { render: () => <Example side="left" content="Copies a link to this project" /> };

export const Right: Story = { render: () => <Example side="right" content="Copies a link to this project" /> };
