import { useState } from "react";
import type { Story } from "../../stories";
import { ContextChip } from "./context-chip";

function Examples() {
  const [file, setFile] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <ContextChip kind="repository" label="greptile/studio" />
      {file && <ContextChip kind="file" label="checkout.tsx" onRemove={() => setFile(false)} />}
      <ContextChip kind="branch" label="main" />
      <ContextChip kind="issue" label="Improve checkout" />
    </div>
  );
}

export const Default: Story = { render: () => <Examples /> };
