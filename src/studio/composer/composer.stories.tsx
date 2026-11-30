import { MicrophoneIcon, UploadSimpleIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import type { Story } from "../../stories";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";
import * as Select from "../../primitives/select/select";
import { Composer, type ComposerProps } from "./composer";

const draft = "Give checkout a calmer, clearer flow.";
const longDraft =
  "Give checkout a calmer, clearer flow. Keep the order summary, the shipping estimate and the payment details in view the whole time, and move the coupon field below the total so it doesn't pull attention from paying.";

/** A composer that owns its draft, with the controls an agent chat puts beside Send. */
function Example({ initial = draft, attached = false, ...props }: Partial<ComposerProps> & { initial?: string; attached?: boolean }) {
  const [value, setValue] = useState(initial);
  const [files, setFiles] = useState(attached);
  const [voice, setVoice] = useState(false);
  return (
    <div className="grid gap-2">
      <Composer
        value={value}
        onValueChange={setValue}
        onSend={() => setValue("")}
        attachments={files ? <Badge>checkout.tsx</Badge> : undefined}
        controls={
          <>
            <Button type="button" size="sm" aria-label="Attach a file" onClick={() => setFiles(true)}>
              <UploadSimpleIcon aria-hidden weight="bold" className="size-4" />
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
            <Button type="button" size="sm" aria-label="Start voice input" onClick={() => setVoice(true)}>
              <MicrophoneIcon aria-hidden weight="bold" className="size-4" />
            </Button>
          </>
        }
        {...props}
      />
      {voice && <output className="text-caption text-ink-muted">Voice input requested.</output>}
    </div>
  );
}

export const Default: Story = { render: () => <Example initial="" /> };
export const Attached: Story = { render: () => <Example attached /> };
export const Sending: Story = { render: () => <Example sending /> };
export const Error: Story = { render: () => <Example error="Could not send. Your message is still here." /> };
export const Disabled: Story = { render: () => <Example disabled /> };
export const NarrowViewport: Story = { render: () => <Example initial={longDraft} attached />, viewport: "mobile" };
