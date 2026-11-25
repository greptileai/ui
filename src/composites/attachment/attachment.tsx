"use client";

import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";

const statuses = {
  ready: "Attached",
  uploading: "Uploading…",
  failed: "Upload failed",
} as const;

export type AttachmentProps = {
  name: string;
  state: keyof typeof statuses;
  description?: string;
  onRemove?: () => void;
  onRetry?: () => void;
};

/**
 * An inline file attachment with an upload outcome and available actions.
 *
 * Use when:
 * - showing a file in the conversation composer while it uploads or after it attaches
 * - letting the app retry a failed upload or remove a file
 *
 * @kind layout
 */
export function Attachment({ name, state, description, onRemove, onRetry }: AttachmentProps) {
  const canRetry = state === "failed" && onRetry;
  return (
    <AgentCard title={name} description={description} icon={<FileIcon />} status={statuses[state]}>
      {(canRetry || onRemove) && (
        <div className="flex flex-wrap justify-end gap-2">
          {onRemove && <Button type="button" size="sm" aria-label={`Remove ${name}`} onClick={onRemove}>Remove</Button>}
          {canRetry && <Button type="button" size="sm" variant="primary" onClick={canRetry}>Retry upload</Button>}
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
