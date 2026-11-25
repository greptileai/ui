import type { Contract } from "../../contract";

export default {
  name: "Button",
  kind: "action",
  purpose: "Runs an action on the current page.",
  useWhen: [
    "submitting or cancelling a form",
    "an action on the current page or item, such as Save, Export, Publish",
  ],
  avoidWhen: [
    { when: "asking the user to confirm a destructive action before running it", use: "ConfirmDialog" },
  ],
  example: `<Button variant="primary" onClick={save}>Save changes</Button>
<Button variant="danger" onClick={remove}>Delete project</Button>`,
} satisfies Contract;
