import type { Story } from "../../stories";
import { ArtifactCard } from "./artifact-card";

export const Default: Story = {
  render: () => <ArtifactCard kind="code" title="Checkout refresh" description="3 files updated" onOpen={() => {}} />,
};

export const Kinds: Story = {
  render: () => (
    <div className="grid gap-4">
      <ArtifactCard kind="code" title="Checkout refresh" description="3 files updated" onOpen={() => {}} />
      <ArtifactCard kind="image" title="Checkout flow.png" description="Image · 1280 × 800" onOpen={() => {}} />
      <ArtifactCard kind="preview" title="Live checkout preview" description="Ready to explore" onOpen={() => {}} />
      <ArtifactCard kind="document" title="Implementation notes" description="Updated just now" />
    </div>
  ),
};
