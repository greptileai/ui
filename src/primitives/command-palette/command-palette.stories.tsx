import { useState } from "react";
import type { Story } from "../../stories";
import { CommandPalette } from "./command-palette";

const commands = [
  { id: "create", label: "Create a task", run: () => {} },
  { id: "checkout", label: "Improve checkout flow", run: () => {} },
  { id: "settings", label: "Open workspace settings", run: () => {} },
];

export const Open: Story = { render: () => <CommandPalette commands={commands} defaultOpen /> };
export const LongContent: Story = {
  render: () => <CommandPalette commands={Array.from({ length: 20 }, (_, index) => ({ id: String(index), label: `Open workspace task ${index + 1} to review progress and assigned work`, run: () => {} }))} defaultOpen />,
};
export const NarrowViewport: Story = { render: () => <CommandPalette commands={commands} defaultOpen />, viewport: "mobile" };
export const Studio: Story = Open;
export const Results: Story = { render: () => <CommandPalette commands={commands} defaultOpen defaultQuery="checkout" /> };
export const Empty: Story = { render: () => <CommandPalette commands={commands} defaultOpen defaultQuery="missing" /> };

function DarkPalette() {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview="Dark" className="min-h-screen scheme-dark">
      {container && <CommandPalette commands={commands} defaultOpen portalContainer={container} />}
    </section>
  );
}

export const StudioDark: Story = { render: () => <DarkPalette /> };
