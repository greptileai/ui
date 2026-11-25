import { useState } from "react";
import type { Story } from "../../stories";
import { MentionPicker, type MentionOption } from "./mention-picker";

const items: MentionOption[] = [
  { value: "person:ravina", label: "Ravina", kind: "person" },
  { value: "agent:studio", label: "Studio Agent", kind: "agent" },
  { value: "agent:review", label: "Review Agent", kind: "agent" },
  { value: "file:checkout", label: "checkout.tsx", kind: "file" },
  { value: "file:styles", label: "styles.css", kind: "file" },
];

function Example({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const [mention, setMention] = useState("");
  return (
    <div className="grid gap-2">
      <MentionPicker items={items} defaultOpen={defaultOpen} onSelect={item => setMention(item.label)} />
      {mention && <output>Mentioned {mention}</output>}
    </div>
  );
}

export const Default: Story = { render: () => <Example /> };
export const Open: Story = { render: () => <Example defaultOpen /> };
