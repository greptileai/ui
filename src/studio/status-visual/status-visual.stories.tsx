import { useEffect } from "react";
import * as Toast from "../../primitives/toast/toast";
import type { Story } from "../../stories";
import { StatusVisual, type StatusTone } from "./status-visual";

type Message = Parameters<ReturnType<typeof Toast.useToast>["add"]>[0] & { id: string };

/** Adds the messages once, last first, so they stack in the order written. They stay until dismissed. */
function Show({ messages }: { messages: readonly Message[] }) {
  const { add } = Toast.useToast();
  useEffect(() => {
    for (const message of [...messages].reverse()) add({ timeout: 0, ...message });
  }, [add, messages]);
  return null;
}

const cells = (tone: StatusTone, count: number) => Array<StatusTone>(count).fill(tone);

const statuses: Message[] = [
  {
    id: "tests",
    title: "Tests passed",
    description: "52 in 1m 12s",
    data: { visual: <StatusVisual kind="pixels" cells={cells("success", 27)} /> },
  },
  {
    id: "merged",
    title: "PR #482 merged",
    description: "fix/checkout-flake → main",
    data: { visual: <StatusVisual kind="steps" steps={["neutral", "accent", "accent", "accent"]} /> },
  },
  {
    id: "deploy",
    title: "Deploy failed",
    description: "Migration timed out",
    data: { visual: <StatusVisual kind="steps" steps={["success", "success", "danger", "neutral", "neutral"]} /> },
  },
  {
    id: "build",
    title: "Build 40% faster",
    description: "52s, usually 1m 26s",
    data: {
      visual: (
        <StatusVisual
          kind="bars"
          bars={[
            { value: 0.76 },
            { value: 0.93 },
            { value: 0.82 },
            { value: 0.86 },
            { value: 0.73 },
            { value: 0.78 },
            { value: 0.5, tone: "success" },
          ]}
        />
      ),
    },
  },
  {
    id: "context",
    title: "Context almost full",
    description: "184k of 200k",
    data: { visual: <StatusVisual kind="pixels" cells={[...cells("warning", 25), ...cells("neutral", 2)]} /> },
  },
  {
    id: "session",
    title: "Session finished",
    description: "Auth refactor · +142 −38",
    data: { visual: <StatusVisual kind="pixels" cells={[...cells("success", 17), ...cells("danger", 4), ...cells("neutral", 6)]} /> },
  },
];

/** Agent statuses, each with a small picture of it on a plain card. */
export const Tones: Story = {
  render: () => (
    <Toast.Root limit={statuses.length}>
      <Show messages={statuses} />
    </Toast.Root>
  ),
};

export const LongMessage: Story = {
  render: () => (
    <Toast.Root>
      <Show
        messages={[
          {
            id: "context",
            title: "Context almost full in the checkout refactor session",
            description: "184k of 200k tokens used. Start a new session to keep the agent's earlier work in view.",
            data: { visual: <StatusVisual kind="pixels" cells={[...cells("warning", 25), ...cells("neutral", 2)]} /> },
          },
        ]}
      />
    </Toast.Root>
  ),
  viewport: "mobile",
};
