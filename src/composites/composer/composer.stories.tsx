import { MicrophoneIcon, UploadSimpleIcon } from "@phosphor-icons/react";
import { useState } from "react";
import type { Story } from "../../stories";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";
import * as Select from "../../primitives/select/select";
import { Composer } from "./composer";

type State = "idle" | "filled" | "attached" | "sending" | "error" | "disabled";

function Example({ state = "idle", label = "Message" }: { state?: State; label?: string }) {
  const [value, setValue] = useState(state === "idle" ? "" : "Give checkout a calmer, clearer flow.");
  const [sent, setSent] = useState("");
  const [attached, setAttached] = useState(state === "attached");
  const [voice, setVoice] = useState(false);
  const disabled = state === "disabled";
  return (
    <div className="grid gap-2">
      <Composer
        label={label}
        value={value}
        onValueChange={setValue}
        onSend={text => { setSent(text); setValue(""); }}
        sending={state === "sending"}
        disabled={disabled}
        error={state === "error" ? "Could not send. Your message is still here." : undefined}
        attachments={attached ? <Badge>checkout.tsx</Badge> : undefined}
        controls={
          <>
            <Button type="button" size="sm" variant="secondary" aria-label="Attach a file" disabled={disabled} onClick={() => setAttached(true)}><UploadSimpleIcon aria-hidden className="size-4" /></Button>
            <div>
              <Select.Root defaultValue="code" items={{ code: "Code", plan: "Plan" }} disabled={disabled}>
                <Select.Trigger aria-label="Mode"><Select.Value /></Select.Trigger>
                <Select.Content><Select.Item value="code">Code</Select.Item><Select.Item value="plan">Plan</Select.Item></Select.Content>
              </Select.Root>
            </div>
            <Button type="button" size="sm" variant="secondary" aria-label="Start voice input" disabled={disabled} onClick={() => setVoice(true)}><MicrophoneIcon aria-hidden className="size-4" /></Button>
          </>
        }
      />
      {voice && <output data-agent-preview-detail="">Voice input requested.</output>}
      {sent && <output data-agent-preview-detail="">Sent: {sent}</output>}
    </div>
  );
}

function Themes({ state }: { state: State }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-agent-preview="Light" className="grid gap-3 p-4"><h2 data-agent-preview-detail="">Light</h2><Example state={state} label="Message, light" /></section>
      <section data-agent-preview="Dark" className="grid gap-3 p-4"><h2 data-agent-preview-detail="">Dark</h2><Example state={state} label="Message, dark" /></section>
    </div>
  );
}

export const Default: Story = { render: () => <Example /> };
export const Studio: Story = { render: () => <Themes state="idle" /> };
export const Attached: Story = { render: () => <Themes state="attached" /> };
export const Sending: Story = { render: () => <Themes state="sending" /> };
export const Error: Story = { render: () => <Themes state="error" /> };
export const Disabled: Story = { render: () => <Themes state="disabled" /> };
