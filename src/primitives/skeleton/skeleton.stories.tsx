import type { Story } from "../../stories";
import { Skeleton } from "./skeleton";

function Examples() {
  return (
    <div className="grid max-w-sm gap-6">
      <div className="grid gap-2"><h3 className="text-field-message text-field-muted">Text / Row</h3><Skeleton /></div>
      <div className="grid gap-2"><h3 className="text-field-message text-field-muted">Card</h3><Skeleton variant="card" /></div>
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
