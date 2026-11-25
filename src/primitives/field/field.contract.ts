import type { Contract } from "../../contract";

export default {
  name: "Field",
  kind: "input",
  purpose:
    "A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>.",
  useWhen: [
    "any value people type: a name, email address, URL, search term, or comment",
    "showing why a value was rejected, next to the control that holds it",
    "giving a Select, Checkbox, or Switch a description or a validation error: put it inside Field.Root",
  ],
  avoidWhen: [
    { when: "picking one value from a fixed list of options", use: "Select" },
    { when: "a yes/no choice that's saved when the form is submitted, such as accepting terms", use: "Checkbox" },
    { when: "an on/off setting that takes effect as soon as it's flipped", use: "Switch" },
    { when: "an error about the whole form or page rather than one value, such as a failed save", use: "Alert" },
  ],
} satisfies Contract;
