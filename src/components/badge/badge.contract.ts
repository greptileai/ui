import type { Contract } from "../../contract";

export default {
  name: "Badge",
  kind: "feedback",
  purpose: "A short, non-interactive label that shows an item's status or category, such as Draft, Paused, or Overdue.",
  useWhen: [
    "the status of a row or record in a list or table",
    "a category or type shown next to an item's name",
  ],
  avoidWhen: [
    { when: "a message that needs a sentence to explain, such as why a page is read-only or a save failed", use: "Alert" },
    { when: "something people click to run an action", use: "Button" },
    { when: "a state people can change, such as on or off", use: "Switch" },
    { when: "extra detail about a control, shown on hover or focus", use: "Tooltip" },
  ],
  example: `<Badge>Draft</Badge>
<Badge tone="success">Paid</Badge>
<Badge tone="danger">Overdue</Badge>`,
} satisfies Contract;
