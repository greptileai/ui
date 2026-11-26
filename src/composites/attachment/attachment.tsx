"use client";

import { useEffect, useRef } from "react";
import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";

const statuses = {
  ready: "Attached",
  uploading: "Uploading…",
  failed: "Upload failed",
} as const;

export type AttachmentProps = {
  /** The file's name, such as "checkout-reference.png". */
  name: string;
  /** Where the upload stands: `uploading`, `ready` once attached, or `failed`. */
  state: keyof typeof statuses;
  /**
   * A line about the file, such as its size, or why the upload failed.
   * @default undefined
   */
  description?: string;
  /**
   * Shows a Remove button. The app takes the file out of the conversation.
   * @default undefined
   */
  onRemove?: () => void;
  /**
   * Shows a Retry upload button while the state is `failed`. The app starts the upload again and sets the state to
   * `uploading`; the card keeps focus, so it isn't lost.
   * @default undefined
   */
  onRetry?: () => void;
};

/**
 * An inline file attachment with an upload outcome and available actions.
 *
 * Use when:
 * - showing a file in the conversation composer while it uploads or after it attaches
 * - letting the app retry a failed upload or remove a file
 *
 * Don't use when:
 * - a repository, file, branch, or issue the conversation refers to, without an upload: use ContextChip
 * - an agent's request or result: use AgentCard
 *
 * @kind layout
 */
export function Attachment({ name, state, description, onRemove, onRetry }: AttachmentProps) {
  const card = useRef<HTMLElement>(null);
  const retrying = useRef(false);

  // Once the app restarts the upload, Retry upload is gone; the card takes focus so it isn't dropped.
  useEffect(() => {
    if (state === "failed" || !retrying.current) return;
    retrying.current = false;
    if (document.activeElement === document.body) card.current?.focus();
  }, [state]);

  const canRetry = state === "failed" && onRetry;
  return (
    <AgentCard ref={card} title={name} description={description} icon={<FileIcon />} status={statuses[state]}>
      {(canRetry || onRemove) && (
        <div className="flex flex-wrap justify-end gap-2">
          {onRemove && (
            <Button type="button" size="sm" aria-label={`Remove ${name}`} onClick={onRemove}>
              Remove
            </Button>
          )}
          {canRetry && (
            <Button
              type="button"
              size="sm"
              variant="primary"
              onClick={() => {
                retrying.current = true;
                onRetry();
              }}
            >
              Retry upload
            </Button>
          )}
        </div>
      )}
    </AgentCard>
  );
}

function FileIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M9 2.5H4.5a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V6M9 2.5 12.5 6M9 2.5V6h3.5M6 9h4M6 11h2.5" />
    </svg>
  );
}
