import type { Story } from "../../stories";
import { Progress } from "./progress";

function Examples() {
  return (
    <div className="grid gap-6">
      <Progress label="Preparing workspace" value={64} />
      <Progress label="Preparing workspace" value={null} />
      <Progress label="Workspace ready" value={100} />
    </div>
  );
}

export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="rounded-lg p-4 scheme-light">
        <h2 className="mb-4 text-caption text-field-muted">Light</h2>
        <Examples />
      </section>
      <section data-field-preview="Dark" className="rounded-lg p-4 scheme-dark">
        <h2 className="mb-4 text-caption text-field-muted">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
