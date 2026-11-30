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

function Example({ items }: { items: MentionOption[] }) {
  const [mention, setMention] = useState("");
  return (
    <div className="grid gap-2">
      <MentionPicker items={items} defaultOpen onSelect={(item) => setMention(item.label)} />
      {mention && <output className="text-body text-ink">Mentioned {mention}</output>}
    </div>
  );
}

export const Open: Story = { render: () => <Example items={items} /> };

export const LongContent: Story = {
  render: () => (
    <Example
      items={[
        { value: "file:promo", label: "src/app/checkout/components/OrderSummaryPromoCodeField.tsx", kind: "file" },
        ...Array.from({ length: 40 }, (_, i) => ({ value: `file:${i}`, label: `checkout-step-${i + 1}.tsx`, kind: "file" as const })),
      ]}
    />
  ),
};

export const NarrowViewport: Story = { render: () => <Example items={items} />, viewport: "mobile" };
