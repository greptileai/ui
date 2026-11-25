import type { Story } from "../../stories";
import { PanelHeader } from "./panel-header";

function Examples() {
  return (
    <div className="grid max-w-sm gap-4">
      <PanelHeader title="Changes" />
      <PanelHeader title="Changes" actions={<a href="#changes" className="inline-flex min-h-control-compact items-center px-2 text-control-compact text-field-ink">View all</a>} />
    </div>
  );
}


export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid content-start gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Examples />
      </section>
      <section data-field-preview="Dark" className="grid content-start gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
