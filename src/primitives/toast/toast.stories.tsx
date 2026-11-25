import { useEffect, useState } from "react";
import type { Story } from "../../stories";
import * as Toast from "./toast";

const messages = [
  { title: "Uploading your file…", data: { tone: "info" }, timeout: 0 },
  { title: "Pull request created.", data: { tone: "success" }, timeout: 0 },
  { title: "Upload failed. Try again.", data: { tone: "danger" }, timeout: 0 },
] as const;

function Publish({ long }: { long?: boolean }) {
  const { add } = Toast.useToast();
  useEffect(() => {
    if (long) {
      add({ id: "long", title: "Some files could not be uploaded to the shared project", description: "Check your connection. Files that finished uploading are already available in the project.", data: { tone: "danger" }, timeout: 0 });
    } else {
      for (const message of messages) add({ id: message.data.tone, title: message.title, data: { tone: message.data.tone }, timeout: message.timeout });
    }
  }, [add, long]);
  return null;
}

function Example({ dark = false, long }: { dark?: boolean; long?: boolean }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen rounded-lg p-4 scheme-dark" : "min-h-screen rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      {container && <Toast.Root portalContainer={container}><Publish long={long} /></Toast.Root>}
    </section>
  );
}

export const Tones: Story = { render: () => <Example /> };
export const LongMessage: Story = { render: () => <Example long />, viewport: "mobile" };
export const Studio: Story = Tones;
export const StudioDark: Story = { render: () => <Example dark /> };

type ToastVisualTone = Extract<Toast.ToastStatusVisual, { kind: "pixels" }>["cells"][number];

const agentMessages = [
  { title: "Tests passed", description: "52 in 1m 12s", visual: { kind: "pixels", cells: Array<ToastVisualTone>(27).fill("success") } },
  { title: "PR #482 merged", description: "fix/checkout-flake → main", visual: { kind: "steps", steps: ["neutral", "accent", "accent", "accent"] } },
  { title: "Deploy failed", description: "Migration timed out", visual: { kind: "steps", steps: ["success", "success", "danger", "neutral", "neutral"] } },
  {
    title: "Build 40% faster",
    description: "52s, usually 1m 26s",
    visual: {
      kind: "bars",
      bars: [
        { value: 0.76 }, { value: 0.93 }, { value: 0.82 }, { value: 0.86 },
        { value: 0.73 }, { value: 0.78 }, { value: 0.5, tone: "success" },
      ],
    },
  },
  {
    title: "Context almost full",
    description: "184k of 200k",
    visual: { kind: "pixels", cells: [...Array<ToastVisualTone>(25).fill("warning"), "neutral", "neutral"] },
  },
  {
    title: "Session finished",
    description: "Auth refactor · +142 −38",
    visual: { kind: "pixels", cells: [...Array<ToastVisualTone>(17).fill("success"), ...Array<ToastVisualTone>(4).fill("danger"), ...Array<ToastVisualTone>(6).fill("neutral")] },
  },
] satisfies readonly { title: string; description: string; visual: Toast.ToastStatusVisual }[];

function PublishAgentStatuses() {
  const { add } = Toast.useToast();
  useEffect(() => {
    for (const { title, description, visual } of [...agentMessages].reverse()) {
      add({ id: title, title, description, data: { visual }, timeout: 0 });
    }
  }, [add]);
  return null;
}

function AgentExample({ dark = false }: { dark?: boolean }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen rounded-lg p-4 scheme-dark" : "min-h-screen rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      {container && <Toast.Root portalContainer={container} limit={agentMessages.length}><PublishAgentStatuses /></Toast.Root>}
    </section>
  );
}

export const AgentStatus: Story = { render: () => <AgentExample /> };
export const AgentStatusDark: Story = { render: () => <AgentExample dark /> };
