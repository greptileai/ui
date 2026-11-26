import { useState } from "react";
import type { Story } from "../../stories";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";
import * as Select from "../../primitives/select/select";
import { Composer, type ComposerProps } from "./composer";

const draft = "Give checkout a calmer, clearer flow.";
const longDraft =
  "Give checkout a calmer, clearer flow. Keep the order summary, the shipping estimate and the payment details in view the whole time, and move the coupon field below the total so it doesn't pull attention from paying.";

function AttachIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M8 10.5V2.5M4.5 6 8 2.5 11.5 6M2.5 10.5v2a1 1 0 0 0 1 1h9a1 1 0 0 0 1-1v-2" />
    </svg>
  );
}

function MicrophoneIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M8 1.5a2 2 0 0 0-2 2V8a2 2 0 0 0 4 0V3.5a2 2 0 0 0-2-2ZM3.5 7.5a4.5 4.5 0 0 0 9 0M8 12v2.5" />
    </svg>
  );
}

/** A composer that owns its draft, with the controls an agent chat puts beside Send. */
function Example({ initial = draft, attached = false, ...props }: Partial<ComposerProps> & { initial?: string; attached?: boolean }) {
  const [value, setValue] = useState(initial);
  const [files, setFiles] = useState(attached);
  return (
    <Composer
      value={value}
      onValueChange={setValue}
      onSend={() => setValue("")}
      attachments={files ? <Badge>checkout.tsx</Badge> : undefined}
      controls={
        <>
          <Button type="button" size="sm" aria-label="Attach a file" onClick={() => setFiles(true)}>
            <AttachIcon />
          </Button>
          <div>
            <Select.Root defaultValue="code" items={{ code: "Code", plan: "Plan" }}>
              <Select.Trigger aria-label="Mode">
                <Select.Value />
              </Select.Trigger>
              <Select.Content>
                <Select.Item value="code">Code</Select.Item>
                <Select.Item value="plan">Plan</Select.Item>
              </Select.Content>
            </Select.Root>
          </div>
          <Button type="button" size="sm" aria-label="Start voice input">
            <MicrophoneIcon />
          </Button>
        </>
      }
      {...props}
    />
  );
}

export const Default: Story = { render: () => <Example initial="" /> };
export const Attached: Story = { render: () => <Example attached /> };
export const Sending: Story = { render: () => <Example sending /> };
export const Error: Story = { render: () => <Example error="Could not send. Your message is still here." /> };
export const Disabled: Story = { render: () => <Example disabled /> };
export const NarrowViewport: Story = { render: () => <Example initial={longDraft} attached />, viewport: "mobile" };
