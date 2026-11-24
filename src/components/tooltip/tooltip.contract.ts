import type { Contract } from "../../contract";

export default {
  name: "Tooltip",
  kind: "overlay",
  purpose:
    "A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens.",
  useWhen: [
    "naming a button that shows only an icon",
    "a hint that helps but isn't needed, such as a keyboard shortcut or the full text of a truncated label",
  ],
  avoidWhen: [
    { when: "information the user needs to finish the task, or that touch-screen users must see", use: "Popover" },
    { when: "anything besides plain text, such as a link, a button, or a heading", use: "Popover" },
    { when: "explaining a form field or showing its error", use: "Field" },
    { when: "a status that should always be visible, such as Draft or Paused", use: "Badge" },
  ],
  example: `<Tooltip content="Pin project">
  <Button variant="ghost" size="sm" aria-label="Pin project">
    <PinIcon />
  </Button>
</Tooltip>`,
} satisfies Contract;
