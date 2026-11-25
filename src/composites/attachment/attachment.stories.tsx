import { useState } from "react";
import type { Story } from "../../stories";
import { Attachment } from "./attachment";

export const Default: Story = { render: () => <Attachment state="ready" name="checkout-reference.png" description="248 KB" /> };
function FailedAttachment() {
  const [state, setState] = useState<"failed" | "uploading">("failed");
  return <Attachment state={state} name="checkout-reference.png" onRetry={() => setState("uploading")} />;
}

export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Attachment state="ready" name="checkout-reference.png" description="248 KB" />
      <Attachment state="uploading" name="checkout-reference.png" />
      <FailedAttachment />
    </div>
  ),
};
