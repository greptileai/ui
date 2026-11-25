import type { Meta, Story } from "../../stories";
import { Button } from "../button/button";
import * as Dialog from "./dialog";

export default { title: "Dialog", component: Dialog.Root } satisfies Meta;

function Example({ body }: { body: string }) {
  return (
    <Dialog.Root defaultOpen>
      <Dialog.Trigger>Edit project</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Edit project</Dialog.Title>
        <Dialog.Description>{body}</Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button variant="primary">Save</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  );
}

export const Open: Story = { render: () => <Example body="The new name is shown to everyone in the workspace." /> };

export const LongContent: Story = {
  render: () => <Example body={"The new name is shown to everyone in the workspace. ".repeat(40)} />,
};

export const NarrowViewport: Story = {
  render: () => <Example body="The new name is shown to everyone in the workspace." />,
  parameters: { viewport: { defaultViewport: "mobile" } },
};
