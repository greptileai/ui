<!-- Generated from the contracts and examples in src/composites/ and src/primitives/ by scripts/generate.ts. Do not edit. -->
# @greptile/ui components

Import every component from `@greptile/ui`. Prefer a composite when one fits: it's the standard pattern, already assembled from primitives. Read "Don't use when" before picking one. If nothing here fits, build the smallest stand-in in the app's `ui-local/` folder and record it in `ui-gaps.md` (see SKILL.md).

| Component | Layer | What it's for |
| --- | --- | --- |
| [ConfirmDialog](#confirmdialog) | composite | The standard prompt before a destructive or irreversible action: a question, an optional sentence, and confirm and cancel buttons. Clicking outside doesn't dismiss it. |
| [Alert](#alert) | primitive | An inline message that stays on the page until the condition behind it changes, such as a read-only project or a failed save. |
| [AlertDialog](#alertdialog) | primitive | Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it. |
| [Badge](#badge) | primitive | A short, non-interactive label that shows an item's status or category, such as Draft, Paused, or Overdue. |
| [Button](#button) | primitive | Runs an action on the current page. |
| [Checkbox](#checkbox) | primitive | A labelled yes/no choice that's saved when the form it belongs to is submitted. |
| [Dialog](#dialog) | primitive | A focused task in a centered window that blocks the page until it's done or dismissed. |
| [Drawer](#drawer) | primitive | A panel that slides in from the left or right edge for details or a secondary task, keeping the page in context. |
| [Field](#field) | primitive | A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>. |
| [Menu](#menu) | primitive | A list of actions that opens from a button, such as a row's Duplicate, Move, Remove. |
| [Popover](#popover) | primitive | A small panel that opens from a button and stays anchored to it, for help text or a quick one- or two-field edit. The rest of the page stays usable. |
| [Select](#select) | primitive | Picks one value from a short, fixed list of options shown in a dropdown. |
| [Switch](#switch) | primitive | Turns a setting on or off, taking effect as soon as it's flipped. |
| [Tabs](#tabs) | primitive | Switches between a few related views of the same page or item, showing one panel at a time. |
| [Tooltip](#tooltip) | primitive | A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens. |

## Composites

Standard patterns, already assembled from primitives. Prefer one when it fits.

### ConfirmDialog

The standard prompt before a destructive or irreversible action: a question, an optional sentence, and confirm and cancel buttons. Clicking outside doesn't dismiss it.

**Use when**
- deleting, discarding, or revoking something
- leaving a page with unsaved changes
- an irreversible step that destroys nothing, such as publishing: use `tone="default"`
- confirming an action picked from a Menu: control `open` and set it from the item's `onClick`

**Don't use when**
- the prompt needs custom content, such as typing the project's name to confirm: use [AlertDialog](#alertdialog)
- anything beyond confirm or cancel, such as a form: use [Dialog](#dialog)

```tsx
"use client";

import { ConfirmDialog, Menu } from "@greptile/ui";
import { useState } from "react";

/** With its own button. */
export function DeleteProject({ onDelete }: { onDelete: () => void }) {
  return (
    <ConfirmDialog
      trigger="Delete project"
      title='Delete "Website redesign"?'
      description="This deletes the project and its history. It can't be undone."
      confirmLabel="Delete project"
      onConfirm={onDelete}
    />
  );
}

/** Opened from a Menu item: no trigger, and `open` is controlled. */
export function ProjectMenu({ onDelete }: { onDelete: () => void }) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item tone="danger" onClick={() => setDeleting(true)}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title='Delete "Website redesign"?'
        description="This deletes the project and its history. It can't be undone."
        confirmLabel="Delete project"
        onConfirm={onDelete}
      />
    </>
  );
}
```

## Primitives

The building blocks. Use them when no composite fits.

### Alert

An inline message that stays on the page until the condition behind it changes, such as a read-only project or a failed save.

**Use when**
- the page or item is in a state people need to know about, such as paused or read-only
- an action on the page failed and people can retry or fix it
- the result of an action people should see, such as a finished import; remove the Alert when it no longer applies
- a short confirmation after an action, such as Link copied: use `live` so screen readers announce it, and remove it after a few seconds

**Don't use when**
- a one- or two-word status on a row or record, such as Draft or Overdue: use [Badge](#badge)
- asking the user to confirm a destructive action before running it: use [ConfirmDialog](#confirmdialog)
- an error about one form field's value: use [Field](#field)
- a hint about one control, shown on hover or focus: use [Tooltip](#tooltip)

```tsx
import { Alert, Button } from "@greptile/ui";

/** Shown after a save fails, so `live` announces it. */
export function SaveFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <Alert.Root tone="danger" live>
      <Alert.Title>Couldn't save changes</Alert.Title>
      <Alert.Description>Check your connection and try again. Your edits are still here.</Alert.Description>
      <Alert.Actions>
        <Button onClick={onRetry}>Try again</Button>
      </Alert.Actions>
    </Alert.Root>
  );
}
```

### AlertDialog

Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it.

**Use when**
- a confirmation that needs more than a question and a sentence, such as typing the workspace's name to confirm

**Don't use when**
- the standard prompt: a question, a sentence, and confirm and cancel buttons: use [ConfirmDialog](#confirmdialog)
- anything more than a confirm/cancel choice, such as a form: use [Dialog](#dialog)

```tsx
"use client";

import { AlertDialog, Field } from "@greptile/ui";
import { useState } from "react";

/** Typing the name to confirm, which ConfirmDialog doesn't do. */
export function DeleteWorkspace({ name, onDelete }: { name: string; onDelete: () => void }) {
  const [typed, setTyped] = useState("");
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger variant="danger">Delete workspace</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Delete "{name}"?</AlertDialog.Title>
        <AlertDialog.Description>This deletes every project in the workspace. It can't be undone.</AlertDialog.Description>
        <Field.Root>
          <Field.Label>Type the workspace's name to confirm</Field.Label>
          <Field.Input value={typed} onValueChange={setTyped} />
        </Field.Root>
        <AlertDialog.Footer>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Close variant="danger" disabled={typed !== name} onClick={onDelete}>
            Delete workspace
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
```

### Badge

A short, non-interactive label that shows an item's status or category, such as Draft, Paused, or Overdue.

**Use when**
- the status of a row or record in a list or table
- a category or type shown next to an item's name

**Don't use when**
- a message that needs a sentence to explain, such as why a page is read-only or a save failed: use [Alert](#alert)
- something people click to run an action: use [Button](#button)
- a state people can change, such as on or off: use [Switch](#switch)
- extra detail about a control, shown on hover or focus: use [Tooltip](#tooltip)

```tsx
import { Badge } from "@greptile/ui";

export function InvoiceStatus({ status }: { status: "draft" | "paid" | "overdue" }) {
  if (status === "paid") return <Badge tone="success">Paid</Badge>;
  if (status === "overdue") return <Badge tone="danger">Overdue</Badge>;
  return <Badge>Draft</Badge>;
}
```

### Button

Runs an action on the current page.

**Use when**
- submitting or cancelling a form
- an action on the current page or item, such as Save, Export, Publish

**Don't use when**
- asking the user to confirm a destructive action before running it: use [ConfirmDialog](#confirmdialog)

```tsx
import { Button } from "@greptile/ui";

export function FormActions({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) {
  return (
    <div className="flex justify-end gap-2">
      <Button onClick={onCancel}>Cancel</Button>
      <Button variant="primary" onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}
```

### Checkbox

A labelled yes/no choice that's saved when the form it belongs to is submitted.

**Use when**
- accepting terms or opting in to something as part of a form
- choosing any number of options from a short list: one Checkbox per option

**Don't use when**
- an on/off setting that takes effect immediately, with no Save button: use [Switch](#switch)
- choosing exactly one option from a list: use [Select](#select)
- running an action right away, such as Export: use [Button](#button)

```tsx
import { Checkbox, Field } from "@greptile/ui";

export function SignupOptions() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox name="notifyOnComment" label="Email me when someone comments" defaultChecked />
      {/* Inside Field.Root to show a validation error */}
      <Field.Root name="terms">
        <Checkbox label="I agree to the terms of service" required />
        <Field.Error match="valueMissing">Accept the terms to continue.</Field.Error>
      </Field.Root>
    </div>
  );
}
```

### Dialog

A focused task in a centered window that blocks the page until it's done or dismissed.

**Use when**
- creating or editing one record with a short form
- a choice that needs more than a sentence of explanation

**Don't use when**
- confirming a destructive or irreversible action: use [ConfirmDialog](#confirmdialog)
- showing an item's details while keeping the page in context: use [Drawer](#drawer)

```tsx
import { Button, Dialog, Field } from "@greptile/ui";

export function NewProject({ onCreate }: { onCreate: () => void }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger variant="primary">New project</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>New project</Dialog.Title>
        <Dialog.Description>Projects group related work.</Dialog.Description>
        <Field.Root name="name">
          <Field.Label>Name</Field.Label>
          <Field.Input placeholder="Website redesign" />
        </Field.Root>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button variant="primary" onClick={onCreate}>
            Create project
          </Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}
```

### Drawer

A panel that slides in from the left or right edge for details or a secondary task, keeping the page in context.

**Use when**
- viewing or editing the details of an item picked from a list
- filters or settings that apply to the current page

**Don't use when**
- a short task that should block the page: use [Dialog](#dialog)
- confirming a destructive action: use [ConfirmDialog](#confirmdialog)

```tsx
import { Drawer } from "@greptile/ui";

type Project = { name: string; owner: string; summary: string };

/** Open while `project` is set, such as after a row's "View details" button. */
export function ProjectDetails({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Drawer.Root open={project !== null} onOpenChange={(open) => !open && onClose()}>
      <Drawer.Content>
        <Drawer.Title>{project?.name}</Drawer.Title>
        <Drawer.Description>Owned by {project?.owner}</Drawer.Description>
        <p className="text-body text-ink">{project?.summary}</p>
        <Drawer.Footer>
          <Drawer.Close>Close</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  );
}
```

### Field

A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>.

**Use when**
- any value people type: a name, email address, URL, search term, or comment
- showing why a value was rejected, next to the control that holds it
- giving a Select, Checkbox, or Switch a description or a validation error: put it inside Field.Root

**Don't use when**
- picking one value from a fixed list of options: use [Select](#select)
- a yes/no choice that's saved when the form is submitted, such as accepting terms: use [Checkbox](#checkbox)
- an on/off setting that takes effect as soon as it's flipped: use [Switch](#switch)
- an error about the whole form or page rather than one value, such as a failed save: use [Alert](#alert)

```tsx
import { Field } from "@greptile/ui";

export function ProjectFields({ nameError }: { nameError: string | null }) {
  return (
    <div className="flex flex-col gap-4">
      <Field.Root name="projectName" invalid={nameError !== null}>
        <Field.Label>Project name</Field.Label>
        <Field.Input placeholder="Website redesign" />
        <Field.Description>Shown to everyone in the workspace.</Field.Description>
        <Field.Error>{nameError}</Field.Error>
      </Field.Root>
      <Field.Root name="summary">
        <Field.Label>Summary</Field.Label>
        <Field.Textarea rows={4} />
      </Field.Root>
    </div>
  );
}
```

### Menu

A list of actions that opens from a button, such as a row's Duplicate, Move, Remove.

**Use when**
- several actions on one item that don't each need a visible button, such as a row's overflow menu
- related commands grouped behind one button, such as Export as CSV and Export as PDF

**Don't use when**
- choosing a value that stays selected and shows in the field, such as a status or an owner: use [Select](#select)
- anything besides actions, such as help text or a small form: use [Popover](#popover)
- one or two actions that fit on the surface: use [Button](#button)
- confirming the destructive action an item starts: the item opens it: use [ConfirmDialog](#confirmdialog)
- turning a setting on or off: use [Switch](#switch)
- switching between views of the same page: use [Tabs](#tabs)

```tsx
"use client";

import { ConfirmDialog, Menu } from "@greptile/ui";
import { useState } from "react";

type Actions = { onDuplicate: () => void; onMove: () => void; onDelete: () => void };

export function ProjectActions({ onDuplicate, onMove, onDelete }: Actions) {
  const [deleting, setDeleting] = useState(false);
  return (
    <>
      <Menu.Root>
        <Menu.Trigger variant="ghost" size="sm">
          Actions
        </Menu.Trigger>
        <Menu.Content align="end">
          <Menu.Item onClick={onDuplicate}>Duplicate</Menu.Item>
          <Menu.Item onClick={onMove}>Move</Menu.Item>
          <Menu.Separator />
          <Menu.Item tone="danger" onClick={() => setDeleting(true)}>
            Delete
          </Menu.Item>
        </Menu.Content>
      </Menu.Root>
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title='Delete "Website redesign"?'
        confirmLabel="Delete project"
        onConfirm={onDelete}
      />
    </>
  );
}
```

### Popover

A small panel that opens from a button and stays anchored to it, for help text or a quick one- or two-field edit. The rest of the page stays usable.

**Use when**
- help or details about a control that need more than a short label, such as a sentence with a link
- a quick edit of one or two fields in place, such as renaming an item or setting a due date

**Don't use when**
- a list of actions to pick from, such as Duplicate, Move, Remove: use [Menu](#menu)
- choosing one value from a list of options for a form field: use [Select](#select)
- a short label for a button or other element, shown on hover or focus: use [Tooltip](#tooltip)
- a form with more than two fields, or a task that should block the page until it's done: use [Dialog](#dialog)
- asking the user to confirm a destructive action: use [ConfirmDialog](#confirmdialog)
- an item's full details, or content long enough to scroll: use [Drawer](#drawer)

```tsx
import { Field, Popover } from "@greptile/ui";

export function DueDate({ onSave }: { onSave: () => void }) {
  return (
    <Popover.Root>
      <Popover.Trigger variant="ghost" size="sm">
        Due date
      </Popover.Trigger>
      <Popover.Content align="start">
        <Popover.Title>Due date</Popover.Title>
        <Popover.Description>Everyone on the project sees this date.</Popover.Description>
        <Field.Root name="dueDate">
          <Field.Label>Date</Field.Label>
          <Field.Input type="date" />
        </Field.Root>
        <div className="flex justify-end gap-2">
          <Popover.Close>Cancel</Popover.Close>
          <Popover.Close variant="primary" onClick={onSave}>
            Save
          </Popover.Close>
        </div>
      </Popover.Content>
    </Popover.Root>
  );
}
```

### Select

Picks one value from a short, fixed list of options shown in a dropdown.

**Use when**
- choosing one value for a form from a known list, such as a role, time zone, or status
- a filter or sort order with a fixed set of choices

**Don't use when**
- a list of actions to run, such as Duplicate, Move, Remove, rather than a value to keep: use [Menu](#menu)
- a value people type freely: use [Field](#field)
- a single yes/no choice: don't build a Yes/No select: use [Checkbox](#checkbox)
- an on/off setting that takes effect immediately: use [Switch](#switch)
- switching between views or panels of content on the same page: use [Tabs](#tabs)

```tsx
import { Field, Select } from "@greptile/ui";

const roles = [
  { value: "viewer", label: "Viewer" },
  { value: "editor", label: "Editor" },
  { value: "admin", label: "Admin" },
];

export function RoleField() {
  return (
    // Field.Root adds the description and error; Select.Label is the label.
    <Field.Root name="role">
      <Select.Root items={roles} defaultValue="viewer">
        <Select.Label>Role</Select.Label>
        <Select.Trigger>
          <Select.Value placeholder="Choose a role" />
        </Select.Trigger>
        <Select.Content>
          {roles.map((role) => (
            <Select.Item key={role.value} value={role.value}>
              {role.label}
            </Select.Item>
          ))}
        </Select.Content>
      </Select.Root>
      <Field.Description>Admins can invite and remove people.</Field.Description>
    </Field.Root>
  );
}
```

### Switch

Turns a setting on or off, taking effect as soon as it's flipped.

**Use when**
- a preference or feature that applies immediately, such as email notifications
- a settings page that saves each change on its own, with no Save button

**Don't use when**
- a yes/no choice that's applied only when a form is submitted: use [Checkbox](#checkbox)
- choosing between more than two options: use [Select](#select)
- switching between views or panels of content: use [Tabs](#tabs)
- an action that runs once, such as Publish or Export: use [Button](#button)

```tsx
import { Switch } from "@greptile/ui";

type Settings = { emailNotifications: boolean };

/** A switch saves as soon as it flips; there's no Save button. */
export function EmailSetting({ settings, onSave }: { settings: Settings; onSave: (changes: Partial<Settings>) => void }) {
  return (
    <Switch
      label="Email notifications"
      checked={settings.emailNotifications}
      onCheckedChange={(on) => onSave({ emailNotifications: on })}
    />
  );
}
```

### Tabs

Switches between a few related views of the same page or item, showing one panel at a time.

**Use when**
- splitting an item's details into sections people move between, such as Overview, Activity, and Settings
- a page with a few groups of content that don't need to be seen at the same time

**Don't use when**
- choosing a value that's saved with a form: use [Select](#select)
- turning one setting on or off: use [Switch](#switch)
- a list of actions to run on the page or item: use [Menu](#menu)

```tsx
import { Tabs } from "@greptile/ui";

export function ProjectTabs() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List>
        <Tabs.Tab value="overview">Overview</Tabs.Tab>
        <Tabs.Tab value="activity">Activity</Tabs.Tab>
        <Tabs.Tab value="settings">Settings</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="overview">The project's goal, owner and due date.</Tabs.Panel>
      <Tabs.Panel value="activity">Recent changes, newest first.</Tabs.Panel>
      <Tabs.Panel value="settings">Who can see and edit the project.</Tabs.Panel>
    </Tabs.Root>
  );
}
```

### Tooltip

A short text label that appears when the user hovers over or focuses an element, naming it or adding a brief hint. It never opens on touch screens.

**Use when**
- naming a button that shows only an icon
- a hint that helps but isn't needed, such as a keyboard shortcut or the full text of a truncated label

**Don't use when**
- information the user needs to finish the task, or that touch-screen users must see: use [Popover](#popover)
- anything besides plain text, such as a link, a button, or a heading: use [Popover](#popover)
- explaining a form field or showing its error: use [Field](#field)
- a status that should always be visible, such as Draft or Paused: use [Badge](#badge)

```tsx
import { Button, Tooltip } from "@greptile/ui";

/** An icon-only button: its aria-label matches the tooltip. */
export function PinButton({ onPin }: { onPin: () => void }) {
  return (
    <Tooltip content="Pin project">
      <Button variant="ghost" size="sm" aria-label="Pin project" onClick={onPin}>
        <PinIcon />
      </Button>
    </Tooltip>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M6 2h4l-.5 4 2.5 2v1H4V8l2.5-2zM8 9v5" />
    </svg>
  );
}
```
