import { useState } from "react";
import type { Story } from "../../stories";
import { ContextChip } from "./context-chip";

function Examples() {
  const [files, setFiles] = useState(["checkout.tsx", "styles.css"]);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ContextChip kind="repository" label="greptile/studio" />
      {files.map((file) => (
        <ContextChip key={file} kind="file" label={file} onRemove={() => setFiles(files.filter((name) => name !== file))} />
      ))}
      <ContextChip kind="branch" label="main" />
      <ContextChip kind="issue" label="Improve checkout" />
    </div>
  );
}

export const Default: Story = { render: () => <Examples /> };

export const LongContent: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <ContextChip kind="file" label="src/app/checkout/components/OrderSummaryPromoCodeField.tsx" onRemove={() => {}} />
      <ContextChip kind="issue" label="Promo codes are applied twice when the order summary re-renders" />
    </div>
  ),
  viewport: "mobile",
};
