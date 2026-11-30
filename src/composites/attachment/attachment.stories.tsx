import { useState } from "react";
import type { Story } from "../../stories";
import { Attachment, type AttachmentProps } from "./attachment";

function Example({ name, description }: { name: string; description?: string }) {
  const [state, setState] = useState<AttachmentProps["state"]>("failed");
  const [removed, setRemoved] = useState(false);
  if (removed) return null;
  return (
    <Attachment
      state={state}
      name={name}
      description={state === "failed" ? description : undefined}
      onRetry={() => setState("uploading")}
      onRemove={() => setRemoved(true)}
    />
  );
}

export const Default: Story = {
  render: () => <Attachment state="ready" name="checkout-reference.png" description="248 KB" onRemove={() => {}} />,
};

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Attachment state="uploading" name="checkout-reference.png" description="248 KB" />
      <Attachment state="ready" name="checkout-reference.png" description="248 KB" onRemove={() => {}} />
      <Example name="checkout-reference.png" description="The connection was interrupted." />
    </div>
  ),
};

export const LongContent: Story = {
  render: () => (
    <Example
      name="checkout-order-summary-promo-code-field-reference-screenshot-final-v3.png"
      description="The connection was interrupted before the upload finished. Check your network and try again."
    />
  ),
  viewport: "mobile",
};
