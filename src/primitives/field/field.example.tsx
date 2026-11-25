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

export function TaskSearch({ query, searching, onQueryChange }: { query: string; searching: boolean; onQueryChange: (query: string) => void }) {
  return (
    <Field.Root name="query">
      <Field.Label>Find work</Field.Label>
      <Field.SearchInput value={query} onValueChange={onQueryChange} loading={searching} placeholder="Search tasks…" />
    </Field.Root>
  );
}
