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
