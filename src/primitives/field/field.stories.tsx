import type { Story } from "../../stories";
import { Switch } from "../switch/switch";
import * as Field from "./field";

export const Default: Story = {
  render: () => (
    <div className="w-3xs">
      <Field.Root name="projectName">
        <Field.Label>Project name</Field.Label>
        <Field.Input placeholder="Website redesign" />
        <Field.Description>Shown to everyone in the workspace.</Field.Description>
        <Field.Error />
      </Field.Root>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      {(["compact", "sm", "md", "lg"] as const).map((size) => (
        <Field.Root key={size} name={size}>
          <Field.Label>{size}</Field.Label>
          <Field.Input size={size} placeholder="Website redesign" />
        </Field.Root>
      ))}
    </div>
  ),
};

export const Search: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      {(["Empty", "Populated", "Loading"] as const).map((state) => (
        <Field.Root key={state} name={state}>
          <Field.Label>{state}</Field.Label>
          <Field.SearchInput
            size="lg"
            placeholder="Search tasks…"
            defaultValue={state === "Empty" ? undefined : "checkout"}
            loading={state === "Loading"}
            loadingLabel="Searching tasks…"
          />
        </Field.Root>
      ))}
    </div>
  ),
};

export const SearchSizes: Story = {
  render: () => (
    <div className="flex w-3xs flex-col gap-4">
      {(["compact", "sm", "md", "lg"] as const).map((size) => (
        <Field.Root key={size} name={size}>
          <Field.Label>{size}</Field.Label>
          <Field.SearchInput size={size} placeholder="Search tasks…" />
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

export const TextareaSizes: Story = {
  render: () => (
    <div className="flex w-sm flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Field.Root key={size} name={size}>
          <Field.Label>{size}</Field.Label>
          <Field.Textarea size={size} rows={1} placeholder="Describe what you want to build…" />
        </Field.Root>
      ))}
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
      <Field.Root name="query" disabled>
        <Field.Label>Find work</Field.Label>
        <Field.SearchInput placeholder="Search tasks…" />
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

export const Horizontal: Story = {
  render: () => (
    <div className="flex w-sm flex-col gap-2">
      <Field.Root orientation="horizontal" name="runEmails">
        <Field.Content>
          <Field.Label>Run notifications</Field.Label>
          <Field.Description>Email me when a run finishes.</Field.Description>
          <Field.Error />
        </Field.Content>
        <Switch defaultChecked />
      </Field.Root>
      <Field.Root orientation="horizontal" name="weeklySummary">
        <Field.Content>
          <Field.Label>Weekly summary</Field.Label>
          <Field.Description>A Monday email with every project I follow, including comments and status changes.</Field.Description>
        </Field.Content>
        <Switch />
      </Field.Root>
    </div>
  ),
};
