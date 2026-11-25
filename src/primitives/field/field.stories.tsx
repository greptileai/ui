import type { Story } from "../../stories";
import * as Field from "./field";

const states = ["Default", "Focus", "Error", "Disabled"] as const;

function TextFieldPanel({ mode }: { mode: "Light" | "Dark" }) {
  return (
    <section aria-label={mode} className={mode === "Light" ? "rounded-lg p-4 scheme-light" : "rounded-lg p-4 scheme-dark"} data-field-preview={mode}>
      <h2 className="mb-4 text-caption text-field-muted">{mode}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {states.map(state => (
          <div key={state} className="w-full max-w-sm" data-field-preview-focus={state === "Focus" ? "" : undefined}>
            <h3 className="mb-2 text-field-message text-field-muted">{state}</h3>
            <Field.Root name="taskName" invalid={state === "Error"} disabled={state === "Disabled"}>
              <Field.Label>Task name</Field.Label>
              <Field.Input controlSize="lg" placeholder="Name your task" />
              {state === "Error" && <Field.Error>Add a name to continue.</Field.Error>}
            </Field.Root>
          </div>
        ))}
      </div>
    </section>
  );
}

export const Default: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <TextFieldPanel mode="Light" />
      <TextFieldPanel mode="Dark" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="grid max-w-sm gap-4">
      {(["compact", "sm", "md", "lg"] as const).map(size => (
        <Field.Root key={size} name={size}>
          <Field.Label>{size}</Field.Label>
          <Field.Input controlSize={size} placeholder="Name your task" />
        </Field.Root>
      ))}
    </div>
  ),
};

export const Textarea: Story = {
  render: () => (
    <div className="w-3xs">
      <Field.Root name="summary">
        <Field.Label>Summary</Field.Label>
        <Field.Textarea rows={4} placeholder="What is this project for?" />
        <Field.Description>Markdown is supported.</Field.Description>
      </Field.Root>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      <Field.Root name="projectName" disabled>
        <Field.Label>Project name</Field.Label>
        <Field.Input defaultValue="Website redesign" />
        <Field.Description>Only owners can change a project's owner.</Field.Description>
      </Field.Root>
      <Field.Root name="summary" disabled>
        <Field.Label>Summary</Field.Label>
        <Field.Textarea defaultValue="Refresh the marketing site for the spring launch." />
      </Field.Root>
    </div>
  ),
};

export const Invalid: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      <Field.Root name="projectName" invalid>
        <Field.Label>Project name</Field.Label>
        <Field.Input defaultValue="Website redesign" />
        <Field.Description>Shown to everyone in the workspace.</Field.Description>
        <Field.Error>A project with this name already exists.</Field.Error>
      </Field.Root>
      <Field.Root name="summary" invalid>
        <Field.Label>Summary</Field.Label>
        <Field.Textarea />
        <Field.Error>Add a summary before publishing.</Field.Error>
      </Field.Root>
    </div>
  ),
};

export const LongLabel: Story = {
  render: () => (
    <div className="w-3xs">
      <Field.Root name="billingContact" invalid>
        <Field.Label>Email address of the person who receives invoices and payment reminders</Field.Label>
        <Field.Input defaultValue="accounts-payable-and-procurement@example-holdings-international.com" />
        <Field.Description>
          We send invoices on the first business day of every month, and a reminder seven days before payment is due.
        </Field.Description>
        <Field.Error>
          This address bounced the last three invoices. Check it with your finance team, or enter another one.
        </Field.Error>
      </Field.Root>
    </div>
  ),
};
