<!-- Generated from the component comments in src/composites/, src/primitives/ and src/studio/ by scripts/generate.ts. Do not edit. -->
# @greptile/ui components

Import every component from `@greptile/ui`. Prefer a composite when one fits: it's the standard pattern, already assembled from primitives. If nothing here fits, build the smallest stand-in in the app's `ui-local/` folder and record it in `ui-gaps.md` (see SKILL.md).

Each component is a folder in `node_modules/@greptile/ui/`. Before you use one, open two files in its folder:

- `<name>.tsx`: the comment above the component, or above `Root` for one with parts, says when to use it and what to use instead.
- `<name>.example.tsx`: the usage to copy.

| Component | Layer | What it's for | Folder |
| --- | --- | --- | --- |
| Attachment | composite | An inline file attachment with an upload outcome and available actions. | `src/composites/attachment/` |
| ConfirmDialog | composite | The standard prompt before a destructive or irreversible action: a question, an optional sentence, a confirm action, and a top-right Close button. Clicking outside doesn't dismiss it. | `src/composites/confirm-dialog/` |
| Stepper | composite | Shows where someone is in a sequence of named form steps. The form owns navigation and validation. | `src/composites/stepper/` |
| TableSkeleton | composite | A loading placeholder in the shape of a Table: keeps the column headers and reserves row height with varied skeleton bars so the table card does not collapse until data arrives. | `src/composites/table-skeleton/` |
| Alert | primitive | An inline message that stays on the page until the condition behind it changes, such as a read-only project or a failed save. | `src/primitives/alert/` |
| AlertDialog | primitive | Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it. | `src/primitives/alert-dialog/` |
| Avatar | primitive | A compact identity marker for a person or agent, with an image or initials. | `src/primitives/avatar/` |
| Badge | primitive | A short, non-interactive label that shows an item's status or category, such as Draft, Paused, or Overdue. | `src/primitives/badge/` |
| Breadcrumb | primitive | The trail of pages above the current one, each a link, ending with the page people are on. It can fold the middle pages into a menu. | `src/primitives/breadcrumb/` |
| Button | primitive | Runs an action on the current page or links to a destination. | `src/primitives/button/` |
| Card | primitive | Frames related content and controls on a bordered surface. The caller lays out the content inside. | `src/primitives/card/` |
| Checkbox | primitive | A labelled yes/no choice that's saved when the form it belongs to is submitted. | `src/primitives/checkbox/` |
| CodeInput | primitive | Six square slots for a numeric verification code, with keyboard navigation, paste and one-time-code autofill. | `src/primitives/code-input/` |
| Collapsible | primitive | A section that a button shows and hides in place, pushing the content below it down. Starts closed unless `defaultOpen` or `open` says otherwise. | `src/primitives/collapsible/` |
| Combobox | primitive | Picks one value from a list by typing to filter it: a text field with the matching options in a dropdown under it. | `src/primitives/combobox/` |
| Dialog | primitive | A focused task in a centered window that blocks the page until it's done or dismissed. Content has a top-right Close button by default; set `showCloseButton={false}` when providing another way to dismiss it. | `src/primitives/dialog/` |
| Drawer | primitive | A panel that slides in from the left or right edge for details or a secondary task, keeping the page in context. | `src/primitives/drawer/` |
| Empty | primitive | A raised panel in place of a view's content, saying why the content isn't there and what the user can do next. Its icon tells an empty view from a failed one at a glance. | `src/primitives/empty/` |
| Field | primitive | A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>. | `src/primitives/field/` |
| Fieldset | primitive | Groups related fields under one legend, and disables them together. `disabled` reaches every Field.Root inside it and every button; put a Switch, Checkbox or Select inside a Field.Root so it's disabled too. | `src/primitives/fieldset/` |
| FilterChip | primitive | A filter shown as a chip in a row of filters above a list or board, such as Assigned to me: people turn it on or off in place, and can remove it. Pressed, it shows a check and a filled background. | `src/primitives/filter-chip/` |
| FullScreenSheet | primitive | A viewport-height sheet for a standalone form or status, with centered content and a decorative background. | `src/primitives/full-screen-sheet/` |
| Icon | primitive | A Phosphor icon sized with the theme's spacing tokens. Screen readers skip it; the nearby text or control's label names what it means. | `src/primitives/icon/` |
| InlineLink | primitive | Underlined text that follows the surrounding font size and line height. It renders a link with `href`, a button with `onClick`, or a non-interactive span with neither. Use `tone="inherit"` to match surrounding text color, such as in an error message. On a tinted surface it inherits color by default. | `src/primitives/inline-link/` |
| InputGroup | primitive | A text box with icons, buttons or text inside it, around one Input or Textarea. On its own its Input looks exactly like Field.Input, and its Textarea like Field.Textarea. Inside Field.Root, the field's label, description, error, `disabled` and `invalid` reach its Input or Textarea as they would Field's. | `src/primitives/input-group/` |
| Item | primitive | A title with optional media and description, arranged as a row, card or tile. The whole item can be a link, or a row or tile can be an action button. | `src/primitives/item/` |
| Kbd | primitive | A keyboard shortcut or keycap shown beside a command, menu item, or hint. | `src/primitives/kbd/` |
| LinkPreview | primitive | A link in running text that shows a preview of where it goes, such as the page's title, a line of detail and an image, when people hover over or focus it. The preview is extra: it doesn't open on touch screens, screen readers read only the link, and nothing in it can be clicked, so everything it shows must also be at the destination. | `src/primitives/link-preview/` |
| MediaImage | primitive | An image that shows a sweeping shine in its place while it is generated or loads, then fades in. | `src/primitives/media-image/` |
| Menu | primitive | A list of actions that opens from a button, such as a row's Duplicate, Move, Remove. | `src/primitives/menu/` |
| Message | primitive | One message in a conversation with an assistant, with its author, time, and a streaming or error state. The person's messages sit in a bubble at the end of the line; the assistant's are plain text under its name, and a reply that failed sits in a red bubble at the start. Put a conversation's messages in an element with `role="log"` and a label, so screen readers announce new ones. | `src/primitives/message/` |
| Meter | primitive | A segmented bar showing how much of a limit is used, with its label and percentage. | `src/primitives/meter/` |
| Pagination | primitive | Previous and Next buttons around the current page's count, such as "4 of 8", for moving through a long list one page at a time. Pages start at one. The buttons call `onPageChange`; they aren't links, so the app loads the page. | `src/primitives/pagination/` |
| Popover | primitive | A small panel that opens from a button and stays anchored to it, for help text or a quick one- or two-field edit. The rest of the page stays usable. | `src/primitives/popover/` |
| Progress | primitive | A segmented bar showing how far one task has got, with its label and percentage. | `src/primitives/progress/` |
| Radio | primitive | Picks exactly one of a few mutually exclusive options, all shown at once. Label the group with `aria-label` or `aria-labelledby`. | `src/primitives/radio/` |
| ResizeHandle | primitive | A focusable separator that resizes an adjacent pane by pointer or keyboard, with optional coordinated highlighting. | `src/primitives/resize-handle/` |
| SegmentedControl | primitive | Picks one of a few short options shown side by side in a compact track, taking effect as soon as it's picked. Label the group with `aria-label` or `aria-labelledby`. | `src/primitives/segmented-control/` |
| Select | primitive | Picks one value from a short, fixed list of options shown in a dropdown. | `src/primitives/select/` |
| Sidebar | primitive | The compact sidebar an app shows beside its main area: a header, primary actions such as New session, small section labels such as Pinned or Recent, and one-line rows that link somewhere or run an action. Rows use `text-sidebar` (12px by default), a 28px minimum height and 14px icon slots. At a 16px root, section labels scale from 11px up to 13px and the product Switcher stays at 16px. Set `--ui-text-scale` on the root for Appearance without changing rem spacing. | `src/primitives/sidebar/` |
| SidebarItem | primitive | A link in an app's sidebar navigation, with an optional icon, details under the label, an unread count and row actions. The current page's link is filled. Put the items in a `<nav>` with an `aria-label`. | `src/primitives/sidebar-item/` |
| Skeleton | primitive | A placeholder in the shape of content that's still loading, such as text, a list row or a card, so the layout holds until the data arrives. It's hidden from screen readers: set `aria-busy` on the region it fills until the content replaces it. | `src/primitives/skeleton/` |
| SplitButton | primitive | Joins a default action to a chevron that opens a menu of alternatives. | `src/primitives/split-button/` |
| StatusIndicator | primitive | A compact status glyph, unread dot, or count badge that sits beside an item or in the corner of an icon. | `src/primitives/status-indicator/` |
| Swatch | primitive | A row of circular or shaped previews for choosing one appearance, with an optional dashed plus button for adding a custom choice. Label the group with `aria-label` or `aria-labelledby`. | `src/primitives/swatch/` |
| Switch | primitive | Turns a setting on or off, taking effect as soon as it's flipped. Save the new value in `onCheckedChange`. | `src/primitives/switch/` |
| Table | primitive | A data table: records in rows and their fields in aligned columns, on a card, with optional sortable columns, a bar for search, filters and table actions, and an empty state that says what to do next. | `src/primitives/table/` |
| Tabs | primitive | Switches between a few related views of the same page or item, showing one panel at a time. Horizontal only. | `src/primitives/tabs/` |
| Toast | primitive | A short message that floats over the page and goes away by itself, reporting the progress or result of an action. Wrap the app in `Toast.Root` once, and add toasts with `Toast.useToast()`. | `src/primitives/toast/` |
| Toggle | primitive | A button that stays on or off until it's pressed again. Its label stays the same in both states; screen readers announce whether it's pressed. | `src/primitives/toggle/` |
| Toolbar | primitive | A row or column of action buttons that acts as one tab stop, with arrow keys moving focus between controls. | `src/primitives/toolbar/` |
| Tooltip | primitive | A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens. Pass `delay={0}` to open immediately on hover. | `src/primitives/tooltip/` |

## Studio only

Patterns for Studio's agent screens, imported from `@greptile/ui/studio`. Don't use them in other apps; if another app needs one, it moves into the library proper first.

| Component | Layer | What it's for | Folder |
| --- | --- | --- | --- |
| ActivityTimeline | studio | The steps of an agent's run, in order, inside a conversation: each step's mark, title, state and optional detail. Screen readers announce a step when its state changes. | `src/studio/activity-timeline/` |
| AgentActivity | studio | A line in a conversation saying where an agent or one of its steps stands: a colored mark, the state in a word, and an optional title and line of detail. | `src/studio/agent-activity/` |
| AgentCard | studio | A card in a conversation for something an agent asks or reports, such as a request to approve or a finished change: a title, a muted line of detail and status, and room for controls. | `src/studio/agent-card/` |
| AgentHandoff | studio | A record in the conversation of work an agent handed to another agent, or shares with agents working in parallel, and where that work stands. | `src/studio/agent-handoff/` |
| ApprovalCard | studio | An agent's request for a person's approval, inside the conversation: the request with Reject and Approve, and then the decision the app recorded. | `src/studio/approval-card/` |
| ArtifactCard | studio | Something an agent made, such as code, an image, a video, a preview or a document, shown in the conversation. | `src/studio/artifact-card/` |
| ChangeComparison | studio | Two values or visual captures shown side by side to explain a change in a conversation. | `src/studio/change-comparison/` |
| Composer | studio | A message input with a Send button, and room for attachments and the app's own controls, such as a mode picker. | `src/studio/composer/` |
| ComposerSurface | studio | The surface, status line and transcript for composing a text or voice message. | `src/studio/composer-surface/` |
| ContextChip | studio | Names a repository, file, branch, or issue attached to a conversation. | `src/studio/context-chip/` |
| MentionPicker | studio | A keyboard-accessible picker for attaching a person, agent, or file mention. | `src/studio/mention-picker/` |
| Plan | studio | The plan an agent is following, inside a conversation: a card with how many steps are done, and the steps in order, each with a mark for whether it's done, in progress or not started. A plan that's already finished when it appears starts with its steps hidden behind a button. Screen readers announce a step when its state changes. | `src/studio/plan/` |
| QuestionCard | studio | An agent's question to a person, inside the conversation: answered by pressing a choice or writing a reply, and then showing the answer the app recorded. | `src/studio/question-card/` |
| RunMetrics | studio | A run's figures inside a conversation, such as elapsed time, files changed and estimated cost, under a status line that reads Live while the run goes on and Complete after it ends. | `src/studio/run-metrics/` |
| StatusVisual | studio | A small picture of an agent's status, 64px wide, for a Toast's `data.visual`: pixels for an amount against a limit, steps for a run's stages, bars for recent values. Screen readers skip it, so the toast's title and description must say the same thing in words. | `src/studio/status-visual/` |
| ToolCall | studio | A record of a tool an agent ran, inside the conversation: what it did, where it stands, and its details behind a button. | `src/studio/tool-call/` |
| VoiceComposer | studio | A voice input with a live transcript, pixel waveform, and recording controls. | `src/studio/voice-composer/` |
