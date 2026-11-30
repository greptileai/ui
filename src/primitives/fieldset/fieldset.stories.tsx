import type { Story } from "../../stories";
import * as Field from "../field/field";
import * as Fieldset from "./fieldset";

export const Default: Story = {
  render: () => (
    <div className="w-3xs">
      <Fieldset.Root>
        <Fieldset.Legend>Billing details</Fieldset.Legend>
        <Field.Root name="company">
          <Field.Label>Company</Field.Label>
          <Field.Input placeholder="Acme Inc." />
        </Field.Root>
        <Field.Root name="taxId">
          <Field.Label>Tax ID</Field.Label>
          <Field.Input placeholder="GB123456789" />
        </Field.Root>
      </Fieldset.Root>
    </div>
  ),
};
