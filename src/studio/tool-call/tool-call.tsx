"use client";

import { FileTextIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import * as Collapsible from "../../primitives/collapsible/collapsible";
import { ScrollArea } from "../../primitives/scroll-area/scroll-area";
import { AgentCard } from "../agent-card/agent-card";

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
    <AgentCard kind="tool" title={title} description={description} status={statusLabels[state]} icon={<FileTextIcon aria-hidden className="size-4" />}>
      {details ? (
        <Collapsible.Root>
          <Collapsible.Trigger size="sm">Tool details</Collapsible.Trigger>
          <Collapsible.Panel>
            <div className="overflow-hidden rounded-md border border-line">
              <ScrollArea orientation="both">
                <div className="p-2 wrap-anywhere">{details}</div>
              </ScrollArea>
            </div>
          </Collapsible.Panel>
        </Collapsible.Root>
      ) : null}
    </AgentCard>
  );
}
