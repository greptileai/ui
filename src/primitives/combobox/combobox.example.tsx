import { Combobox, Field } from "@greptile/ui";

const repositories = [
  { value: "studio", label: "greptile/studio" },
  { value: "ui", label: "greptile/ui" },
  { value: "api", label: "greptile/api" },
];

export function RepositoryField() {
  return (
    // Field.Root adds the label, description and error; typing in the input filters the list.
    <Field.Root name="repository">
      <Field.Label>Repository</Field.Label>
      <Combobox.Root items={repositories}>
        <Combobox.Input placeholder="Find a repository" />
        <Combobox.Content>
          <Combobox.Empty>No repositories found.</Combobox.Empty>
          <Combobox.List>
            {(repository: (typeof repositories)[number]) => (
              <Combobox.Item key={repository.value} value={repository}>
                {repository.label}
              </Combobox.Item>
            )}
          </Combobox.List>
        </Combobox.Content>
      </Combobox.Root>
      <Field.Description>The agent reads this repository's code.</Field.Description>
    </Field.Root>
  );
}
