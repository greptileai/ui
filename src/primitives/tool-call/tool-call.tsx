"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import type { ReactNode } from "react";
import { AgentCard } from "../agent-card/agent-card";
import { Button } from "../button/button";

const statusLabels = { running: "Running", complete: "Complete", failed: "Failed" } as const;

export type ToolCallProps = {
  /** What the tool did or is doing, in a short line, such as "Updated the payment form" */
  title: string;
  /**
   * Where the tool's work stands, shown as a word after the description. Whether its details are open is the Tool
   * details button's own state, not this one.
   */
  state: keyof typeof statusLabels;
  /**
   * A line of detail under the title, such as what to do about a failure.
   * @default undefined
   */
  description?: string;
  /**
   * The tool's details, such as the steps it took, behind a Tool details button.
   * @default undefined
   */
  details?: ReactNode;
};

/**
 * A record of a tool an agent ran, inside the conversation: what it did, where it stands, and its details behind a
 * button.
 *
 * Use when:
 * - an agent reports a tool it is running, or one that finished or failed
 * - people may want the tool's details without leaving the conversation
 *
 * Don't use when:
 * - the agent made something to open, such as code, an image or a document: use ArtifactCard
 * - the agent handed its work to another agent: use AgentHandoff
 *
 * @kind layout
 */
export function ToolCall({ title, state, description, details }: ToolCallProps) {
  return (
    <AgentCard title={title} description={description} status={statusLabels[state]} icon={<ToolIcon />}>
      {details ? (
        <Collapsible.Root className="grid justify-items-start gap-2">
          <Collapsible.Trigger render={<Button size="sm" />}>Tool details</Collapsible.Trigger>
          <Collapsible.Panel className="w-full min-w-0 overflow-auto rounded-md border border-line p-2 text-body wrap-anywhere">
            {details}
          </Collapsible.Panel>
        </Collapsible.Root>
      ) : null}
    </AgentCard>
  );
}

function ToolIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M9.5 2h-5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V5Z" />
      <path d="M9.5 2v3h3M6 8.5h4M6 11h4" />
    </svg>
  );
}
