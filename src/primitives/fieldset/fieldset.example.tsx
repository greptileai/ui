import { Field, Fieldset } from "@greptile/ui";

/** The billing fields, disabled together while the form saves. */
export function BillingDetails({ saving }: { saving: boolean }) {
  return (
    <Fieldset.Root disabled={saving}>
      <Fieldset.Legend>Billing details</Fieldset.Legend>
      <Field.Root name="company">
        <Field.Label>Company</Field.Label>
        <Field.Input />
      </Field.Root>
      <Field.Root name="taxId">
        <Field.Label>Tax ID</Field.Label>
        <Field.Input />
      </Field.Root>
    </Fieldset.Root>
  );
}
