import { Field, Fieldset } from "@greptile/ui";

/** Every field in the group is disabled while it saves. */
export function BillingAddress({ saving }: { saving: boolean }) {
  return (
    <Fieldset.Root disabled={saving}>
      <Fieldset.Legend>Billing address</Fieldset.Legend>
      <Field.Root name="street">
        <Field.Label>Street</Field.Label>
        <Field.Input autoComplete="street-address" />
      </Field.Root>
      <Field.Root name="city">
        <Field.Label>City</Field.Label>
        <Field.Input autoComplete="address-level2" />
      </Field.Root>
    </Fieldset.Root>
  );
}
