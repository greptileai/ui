import { useState } from "react";
import type { Story } from "../../stories";
import { WorkspaceSwitcher } from "./workspace-switcher";

const personIcon = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className="size-4">
    <circle cx="8" cy="5.5" r="2.5" />
    <path d="M3 13.5c.8-2.3 2.7-3.5 5-3.5s4.2 1.2 5 3.5" />
  </svg>
);

const options = [
  { id: "studio", name: "Greptile Studio", detail: "12 teammates" },
  { id: "personal", name: "Personal workspace", avatar: personIcon },
];

function Example({ open = false, long = false }: { open?: boolean; long?: boolean }) {
  const [value, setValue] = useState("studio");
  const [createRequested, setCreateRequested] = useState(false);
  return (
    <div className="grid gap-2">
      <WorkspaceSwitcher
        options={long ? [...options, { id: "infra", name: "Shared infrastructure and developer productivity workspace" }] : options}
        value={value}
        onValueChange={setValue}
        onCreate={() => setCreateRequested(true)}
        defaultOpen={open}
      />
      {createRequested && <output className="text-micro text-ink-muted">Create workspace requested</output>}
    </div>
  );
}

export const Default: Story = { render: () => <Example /> };
export const Open: Story = { render: () => <Example open /> };
export const LongContent: Story = { render: () => <Example open long /> };
export const NarrowViewport: Story = { render: () => <Example open />, viewport: "mobile" };
