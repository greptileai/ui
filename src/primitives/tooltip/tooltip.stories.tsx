import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Tooltip, type TooltipProps } from "./tooltip";

function Example({ content, delay, defaultOpen = true }: Pick<TooltipProps, "content" | "delay" | "defaultOpen">) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <Tooltip content={content} delay={delay} defaultOpen={defaultOpen}>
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
export const Shortcut: Story = { render: () => <Example content="Share · S" /> };

export const ImmediateOnHover: Story = {
  render: () => <Example content="Copies a link to this project" delay={0} defaultOpen={false} />,
  play: async (page) => {
    const button = page.getByRole("button", { name: "Share", exact: true });
    const box = await button.boundingBox();
    if (!box) throw new Error("Tooltip trigger is not visible");

    const time = new Date();
    await page.clock.install({ time });
    await page.clock.pauseAt(new Date(time.getTime() + 1000));
    try {
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
      await page.clock.runFor(16);
      if ((await button.getAttribute("data-popup-open")) === null) {
        throw new Error("Tooltip did not open immediately on hover");
      }
    } finally {
      await page.clock.resume();
    }
  },
};
