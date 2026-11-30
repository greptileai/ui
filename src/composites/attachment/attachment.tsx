"use client";

import { FileTextIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { Button } from "../../primitives/button/button";
import * as Item from "../../primitives/item/item";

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
   * `uploading`; the button stays, busy and still focused, until the upload is attached or fails again.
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
 * - a file outside the conversation composer, such as in a project's files: use Item
 *
 * @kind layout
 */
export function Attachment({ name, state, description, onRemove, onRetry }: AttachmentProps) {
  // After Retry upload is pressed, it stays through the new upload, busy but focusable, so focus isn't dropped.
  const [retried, setRetried] = useState(false);
  const retrying = retried && state === "uploading";
  const canRetry = onRetry && (state === "failed" || retrying);
  return (
    <Item.Root variant="card">
      <Item.Media>
        <FileTextIcon className="size-4" />
      </Item.Media>
      <Item.Content>
        <Item.Title>{name}</Item.Title>
        <Item.Description>
          {description}
          {description && " · "}
          {statuses[state]}
        </Item.Description>
      </Item.Content>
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
              loading={retrying}
              onClick={() => {
                setRetried(true);
                onRetry();
              }}
            >
              Retry upload
            </Button>
          )}
        </div>
      )}
    </Item.Root>
  );
}
