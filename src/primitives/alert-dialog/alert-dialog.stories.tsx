import type { Meta, Story } from "../../stories";
import * as AlertDialog from "./alert-dialog";

export default { title: "AlertDialog", component: AlertDialog.Root } satisfies Meta;

function Example({ name }: { name: string }) {
  return (
    <AlertDialog.Root defaultOpen>
      <AlertDialog.Trigger variant="danger">Delete project</AlertDialog.Trigger>
      <AlertDialog.Content>
        <AlertDialog.Title>Delete "{name}"?</AlertDialog.Title>
        <AlertDialog.Description>This deletes the project and its history. It can't be undone.</AlertDialog.Description>
        <AlertDialog.Footer>
          <AlertDialog.Close>Cancel</AlertDialog.Close>
          <AlertDialog.Close variant="danger">Delete project</AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}

export const Open: Story = { render: () => <Example name="Website redesign" /> };

export const LongContent: Story = {
  render: () => <Example name={"Quarterly planning for the platform infrastructure migration ".repeat(4)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example name="Website redesign" />,
  parameters: { viewport: { defaultViewport: "mobile" } },
};
