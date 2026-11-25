import type { Story } from "../../stories";
import * as Avatar from "./avatar";

function Examples() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar.Root name="Riley Ortiz" initials="R" />
      <Avatar.Root name="Studio agent" initials="S" variant="agent" />
      <Avatar.Group>
        <Avatar.Root name="Jordan Lane" initials="J" />
        <Avatar.Root name="Ashley Brooks" initials="A" />
        <Avatar.Root name="Riley Ortiz" initials="R" />
      </Avatar.Group>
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
