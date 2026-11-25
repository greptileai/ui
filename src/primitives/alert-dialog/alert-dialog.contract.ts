import type { Contract } from "../../contract";

export default {
  name: "AlertDialog",
  kind: "overlay",
  purpose:
    "Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it.",
  useWhen: [
    "a confirmation that needs more than a question and a sentence, such as typing the workspace's name to confirm",
  ],
  avoidWhen: [
    { when: "the standard prompt: a question, a sentence, and confirm and cancel buttons", use: "ConfirmDialog" },
    { when: "anything more than a confirm/cancel choice, such as a form", use: "Dialog" },
  ],
} satisfies Contract;
