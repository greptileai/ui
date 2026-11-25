import type { Contract } from "../../contract";

export default {
  name: "Button",
  kind: "action",
  purpose: "Runs an action on the current page.",
  useWhen: [
    "submitting or cancelling a form",
    "an action on the current page or item, such as Save, Export, Publish",
    "an icon-only action with an accessible name, using size=\"icon\"",
    "an action in progress, using loading to keep focus and prevent repeat activation",
  ],
  avoidWhen: [
    { when: "asking the user to confirm a destructive action before running it", use: "AlertDialog" },
  ],
  example: `<Button variant="primary" size="sm" onClick={save}>Save changes</Button>
<Button variant="danger" onClick={remove}>Delete project</Button>
<Button size="icon" aria-label="Send message" onClick={send}>
  <ArrowUpIcon aria-hidden="true" />
</Button>
<Button variant="primary" loading={saving} aria-labelledby={labelId} onClick={save}>
  <span id={labelId}>{saving ? "Saving…" : "Save changes"}</span>
</Button>`,
} satisfies Contract;
