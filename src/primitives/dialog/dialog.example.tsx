import { Button, Dialog, Field } from "@greptile/ui";

export function NewProject({ onCreate }: { onCreate: () => void }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger variant="primary">New project</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Header>
          <Dialog.Title>New project</Dialog.Title>
          <Dialog.Description>Projects group related work.</Dialog.Description>
        </Dialog.Header>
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
