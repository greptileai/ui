import type { Story } from "../../stories";
import { ScrollArea } from "./scroll-area";

const items = Array.from({ length: 24 }, (_, i) => `Session ${i + 1}`);

export const Default: Story = {
  render: () => (
    <div className="flex max-h-16 w-full max-w-3xs flex-col rounded-lg border border-line bg-surface">
      <ScrollArea>
        <ul className="flex flex-col gap-1 p-2">
          {items.map((item) => (
            <li key={item} className="rounded-md px-2 py-1 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  ),
};

export const FadeEdges: Story = {
  render: () => (
    <div className="flex max-h-16 w-full max-w-3xs flex-col rounded-lg border border-line bg-surface">
      <ScrollArea fadeEdges>
        <ul className="flex flex-col gap-1 p-2">
          {items.map((item) => (
            <li key={item} className="rounded-md px-2 py-1 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  ),
};

export const Horizontal: Story = {
  render: () => (
    <div className="w-full max-w-3xs rounded-lg border border-line bg-surface p-2">
      <ScrollArea orientation="horizontal" fadeEdges>
        <div className="flex gap-2">
          {items.slice(0, 10).map((item) => (
            <span key={item} className="shrink-0 rounded-md bg-surface-muted px-2 py-1 text-caption text-ink">
              {item}
            </span>
          ))}
        </div>
      </ScrollArea>
    </div>
  ),
};

export const HiddenScrollbar: Story = {
  render: () => (
    <div className="flex max-h-16 w-full max-w-3xs flex-col rounded-lg border border-line bg-surface">
      <ScrollArea scrollbar={false} fadeEdges>
        <ul className="flex flex-col gap-1 p-2">
          {items.map((item) => (
            <li key={item} className="rounded-md px-2 py-1 text-body text-ink">
              {item}
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  ),
};

export const BothAxes: Story = {
  render: () => (
    <div className="flex max-h-16 w-full max-w-3xs flex-col rounded-lg border border-line bg-surface">
      <ScrollArea orientation="both" fadeEdges>
        <pre className="p-2 font-mono text-caption text-ink">
          {items
            .slice(0, 12)
            .map((item) => `${item} — long diagnostic line extending past the viewport edge`)
            .join("\n")}
        </pre>
      </ScrollArea>
    </div>
  ),
};
