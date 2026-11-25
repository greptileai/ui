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
} satisfies Contract;
