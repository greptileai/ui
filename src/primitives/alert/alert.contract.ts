import type { Contract } from "../../contract";

export default {
  name: "Alert",
  kind: "feedback",
  purpose:
    "An inline message that stays on the page until the condition behind it changes, such as a read-only project or a failed save.",
  useWhen: [
    "the page or item is in a state people need to know about, such as paused or read-only",
    "an action on the page failed and people can retry or fix it",
    "the result of an action people should see, such as a finished import; remove the Alert when it no longer applies",
    "a short confirmation after an action, such as Link copied: use `live` so screen readers announce it, and remove it after a few seconds",
  ],
  avoidWhen: [
    { when: "a one- or two-word status on a row or record, such as Draft or Overdue", use: "Badge" },
    { when: "asking the user to confirm a destructive action before running it", use: "ConfirmDialog" },
    { when: "an error about one form field's value", use: "Field" },
    { when: "a hint about one control, shown on hover or focus", use: "Tooltip" },
  ],
  example: `<Alert.Root tone="danger">
  <Alert.Title>Couldn't save changes</Alert.Title>
  <Alert.Description>Check your connection and try again. Your edits are still here.</Alert.Description>
  <Alert.Actions>
    <Button onClick={save}>Try again</Button>
  </Alert.Actions>
</Alert.Root>`,
} satisfies Contract;
