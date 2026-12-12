# Studio UX flows

Engineers and review bots should check UI changes against these rules before shipping. The shared rules also apply to Greptile web UI outside Studio.

## Navigation and settings

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Ask “What changes when I click this?” Product → global navigation; item → collection pane; peer view → tab; narrower result set → filter or scope picker; operation → button. | Open a session from the collection pane, narrow the list with a Sandbox filter, and use a button to Export. | Make Sandbox and Export tabs on the sessions page. |
| Show second-row tabs only for two or more available peer views of the same page or item; omit the strip and its blank row for one view, but keep an applicable tab visible when its results are empty. | Keep a session's Files tab visible beside Chat when there are no files; omit the strip when Chat is the only available view. | Hide Files when empty or leave an empty tab row above Chat. |
| Keep existing status queues, such as Scanner's New and Merged, as deliberate exceptions to the tab-versus-filter rule. | Keep Scanner's New and Merged queues as tabs. | Copy those tabs to a new Studio list just to filter it by status. |
| Put a shared, sentence-case `SectionHeader` above each settings `Card`; keep the page title in the header bar. | Put “API keys” above the card with `SectionHeader` and “Settings” in the header bar. | Use `CardTitle` or a raw `<h2>` inside the card as the section title. |

## Dialogs, warnings, and errors

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Use drawers (side sheets) only for chat; use a centered dialog or inline controls for other content, or a dedicated page for a full workflow. | Open **Share app** in a centered dialog. | Open app sharing in a side drawer. |
| Place **Cancel** on the left and one verb–object confirm button on the right; use destructive red for destructive or irreversible loss (delete, remove, revoke, disconnect, discard), and primary otherwise. | Put **Cancel** on the left and the red **Delete key** button on the right. | Use a neutral **Revoke access** button for an action that removes access. |
| Always confirm delete, remove, and disconnect actions; if a dialog is already open, confirm inline rather than opening a second modal. | Ask for confirmation inside **Share app** before removing a member. | Remove the member immediately or stack a confirmation modal over **Share app**. |
| Put warnings in an amber callout, not on the button; warned constructive actions stay neutral black, and destructive actions stay red. | Show an amber warning above the neutral black **Create organization** button. | Turn **Create organization** orange to carry the warning. |
| Use neutral primary buttons for ordinary actions; reserve green for sign-up, onboarding, and brand moments. | Use a neutral **Save skill** button. | Make **Save skill** green just because it's the main action. |
| Show a one-line error next to what failed, with a chevron or **Learn more** to expand details inline; toast only when there's no anchor (a background job, after navigation, or after the action's dialog closes), and never use both for one failure. | Show “Couldn't save skill” next to **Save skill**, with **Learn more** to expand the details. | Show a long error block by default and repeat the same error in a toast. |

## Empty states and recovery

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Center empty states with zero or one action in the main card, following the no-sessions-found pattern. | Center “No apps yet” and **Create app** in the apps card. | Put the empty message and button in a banner above a blank card. |
| In permission-aware empty states, show one neutral CTA the viewer can use; give read-only viewers explanatory copy instead of a dead CTA. | Show editors a neutral **Create app** button and viewers “No apps yet. An admin can create one.” | Show viewers a disabled or nonfunctional **Create app** button. |
| When an editor save conflicts, show a one-line error next to Save, keep the draft, offer **Copy** and **Compare**, and discard only on explicit user choice. | Show “This skill changed elsewhere” next to **Save skill**; keep the draft available to copy or compare until the user explicitly discards it. | Reload the latest skill over the unsaved draft when saving conflicts. |
| If a flow needs a connection, offer a direct **Connect [X]** step and return to the pending flow with the draft intact. | **Connect GitHub** takes the user straight to connection and then back to their prefilled app setup. | Send the user to generic settings and make them restart app setup. |

## Search and filters

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Deep-link to the matched child, show breadcrumbs for its scope, keep the query across views, and offer **Clear search** when nothing matches. | Searching “API keys” opens the matching child under its organization settings breadcrumb; returning to results keeps the query, and an unmatched query offers **Clear search**. | Open the settings landing page, drop the query on navigation, and leave no way to clear an empty result list. |
| Highlight the first match by default; Up/Down moves the highlight, Enter opens the highlighted match, and Escape clears the query; don't handle these shortcuts during IME composition. | Let Enter commit composed text without navigating; after composition, Down highlights the next match and Enter opens it. | Treat the Enter that commits composed text as a request to open the first result. |

## In-flight chat

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Dock questions and approvals above the composer without clearing or replacing the draft. | Show the pending approval above the composer so a typed follow-up stays in place while the user answers. | Swap the text field for the approval and lose the draft. |
| Use **Steer** to update the current run and **Queue** to wait for it to finish; keep **Stop** visible while the user types during a run. | Show **Steer** and **Queue** as distinct follow-up options while **Stop** remains visible beside the draft. | Label both modes **Send** and hide **Stop** as soon as the user types. |
| Keep plans and handoff links outside **Worked** folds. | Show the plan and the link to the next session in the timeline even when **Worked** is collapsed. | Make the user expand **Worked** to find the plan or follow the handoff. |

## Batch and list actions

| Rule | **Do** | **Don't** |
| --- | --- | --- |
| Report partial batch outcomes and each list action's result next to its control, toast only when there is no anchor, and retry only failed items. | Show “Archived 3 of 5 sessions; 2 failed” next to the batch action and retry just those two; show a separate restore result on its row. | Report “Archive failed” for the whole batch, retry all five, and leave a separate restore silent. |
