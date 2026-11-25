import type { Contract } from "../../contract";

export default {
  name: "Checkbox",
  kind: "input",
  purpose: "A labelled yes/no choice that's saved when the form it belongs to is submitted.",
  useWhen: [
    "accepting terms or opting in to something as part of a form",
    "choosing any number of options from a short list: one Checkbox per option",
  ],
  avoidWhen: [
    { when: "an on/off setting that takes effect immediately, with no Save button", use: "Switch" },
    { when: "choosing exactly one option from a list", use: "Select" },
    { when: "running an action right away, such as Export", use: "Button" },
  ],
  example: `<Checkbox name="notifyOnComment" label="Email me when someone comments" defaultChecked />

{/* Inside Field.Root to show a validation error */}
<Field.Root name="terms">
  <Checkbox label="I agree to the terms of service" required />
  <Field.Error match="valueMissing">Accept the terms to continue.</Field.Error>
</Field.Root>`,
} satisfies Contract;
