import type { Story } from "../../stories";
import { Kbd } from "./kbd";

export const Default: Story = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Kbd>⌘K</Kbd>
      <Kbd>⌘⇧O</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  ),
};
