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
