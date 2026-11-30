import type { Story } from "../../stories";
import * as Collapsible from "./collapsible";

export const Default: Story = {
  render: () => (
    <div className="grid max-w-sm gap-6">
      <Collapsible.Root>
        <Collapsible.Trigger size="sm">Details</Collapsible.Trigger>
        <Collapsible.Panel>
          <p>Checked 12 files and updated the payment form.</p>
        </Collapsible.Panel>
      </Collapsible.Root>
      <Collapsible.Root defaultOpen>
        <Collapsible.Trigger size="sm">Details</Collapsible.Trigger>
        <Collapsible.Panel>
          <p>Checked 12 files and updated the payment form. The order summary now sits above the payment fields on narrow screens.</p>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  ),
};
