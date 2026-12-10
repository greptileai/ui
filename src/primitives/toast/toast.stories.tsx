import { GitMergeIcon } from "@phosphor-icons/react/ssr";
import { useEffect } from "react";
import type { Story } from "../../stories";
import * as Toast from "./toast";

type Message = Parameters<ReturnType<typeof Toast.useToast>["add"]>[0] & { id: string };

/** Adds the messages once, last first: the newest toast is on top, so they stack in the order written. They stay until dismissed. */
function Show({ messages }: { messages: readonly Message[] }) {
  const { add } = Toast.useToast();
  useEffect(() => {
    for (const message of [...messages].reverse()) add({ timeout: 0, ...message });
  }, [add, messages]);
  return null;
}

const tones: Message[] = [
  { id: "danger", title: "Upload failed. Try again.", data: { tone: "danger" } },
  { id: "success", title: "Pull request created.", data: { tone: "success" } },
  { id: "info", title: "Uploading your file…", data: { tone: "info" } },
  { id: "neutral", title: "Session link copied", data: { tone: "neutral" } },
];

export const Tones: Story = {
  render: () => (
    <Toast.Root limit={4}>
      <Show messages={tones} />
    </Toast.Root>
  ),
};

const long: Message[] = [
  {
    id: "long",
    title: "Some files could not be uploaded to the shared project",
    description: "Check your connection. Files that finished uploading are already available in the project.",
    actionProps: { children: "Retry upload", onClick: () => undefined },
    data: { tone: "danger" },
  },
];

export const LongMessage: Story = {
  render: () => (
    <Toast.Root>
      <Show messages={long} />
    </Toast.Root>
  ),
  viewport: "mobile",
};

/** A status with a small picture beside it, on a plain card. Studio's StatusVisual draws agent statuses. */
export const Visual: Story = {
  render: () => (
    <Toast.Root>
      <Show
        messages={[
          {
            id: "merged",
            title: "PR #482 merged",
            description: "fix/checkout-flake → main",
            data: { visual: <GitMergeIcon aria-hidden className="size-6 shrink-0 text-ink-muted" /> },
          },
        ]}
      />
    </Toast.Root>
  ),
};

const inlineAction: Message[] = [
  {
    id: "archived",
    title: "Archived “Fix sidebar menu spacing”",
    actionProps: { children: "Undo", onClick: () => undefined },
    data: { visual: <GitMergeIcon aria-hidden className="size-4 shrink-0 text-ink-muted" /> },
  },
];

/** A single-line toast with an action and no description places the button inline beside the title. */
export const InlineAction: Story = {
  render: () => (
    <Toast.Root>
      <Show messages={inlineAction} />
    </Toast.Root>
  ),
  viewport: "mobile",
};
