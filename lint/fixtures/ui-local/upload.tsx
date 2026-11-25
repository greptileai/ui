// The stand-in folder at the root, for an app without src/ (a Next.js app with app/ at the root).
// Base UI and a file input are allowed here, as in src/ui-local/; everything else in the preset still applies.
import { Field } from "@base-ui/react/field";

export function Upload() {
  return (
    <Field.Root className="flex flex-col gap-1">
      <Field.Label className="text-body text-ink">Attachment</Field.Label>
      <input type="file" name="attachment" />
    </Field.Root>
  );
}

export const Amount = () => <input type="number" aria-label="Amount" />; // expect: no-bare-input
export const Gradient = () => <div className="bg-linear-to-r from-primary" />; // expect: no-restricted-classes
