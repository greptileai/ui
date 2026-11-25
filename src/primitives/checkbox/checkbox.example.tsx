import { Checkbox, Field } from "@greptile/ui";

export function SignupOptions() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox name="notifyOnComment" label="Email me when someone comments" defaultChecked />
      {/* Inside Field.Root to show a validation error */}
      <Field.Root name="terms">
        <Checkbox label="I agree to the terms of service" required />
        <Field.Error match="valueMissing">Accept the terms to continue.</Field.Error>
      </Field.Root>
    </div>
  );
}
