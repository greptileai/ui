import { Collapsible } from "@greptile/ui";

export function RunDetails() {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger size="sm">Details</Collapsible.Trigger>
      <Collapsible.Panel>Checked 12 files and updated the payment form.</Collapsible.Panel>
    </Collapsible.Root>
  );
}
