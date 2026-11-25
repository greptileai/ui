import { useState } from "react";
import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Tooltip, type TooltipProps } from "./tooltip";

function Example({ content, defaultOpen = true }: Pick<TooltipProps, "content" | "defaultOpen">) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Tooltip content={content} defaultOpen={defaultOpen}>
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

function StudioPanel({ dark }: { dark?: boolean }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "grid gap-8 rounded-lg p-4 scheme-dark" : "grid gap-8 rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      {container && (
        <div className="flex flex-wrap gap-8 pb-3">
          <Tooltip content="Open task details" side="bottom" defaultOpen={!dark} portalContainer={container}>
            <button type="button" className="text-field-value text-field-ink">Task details</button>
          </Tooltip>
          <Tooltip content="New task" shortcut="N" side="bottom" defaultOpen={dark} portalContainer={container}>
            <button type="button" className="text-field-value text-field-ink">New task</button>
          </Tooltip>
        </div>
      )}
    </section>
  );
}

export const Studio: Story = {
  render: () => <StudioPanel />,
};

export const StudioDark: Story = { render: () => <StudioPanel dark /> };

export const Hover: Story = { render: () => <Example content="Copies a link to this project" defaultOpen={false} /> };
