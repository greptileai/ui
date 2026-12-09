import type { ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";

export type ChangeComparisonProps = {
  /** The current value. */
  current: ReactNode;
  /** The proposed value. */
  proposed: ReactNode;
  /** Label for the current value. @default "Current" */
  currentLabel?: string;
  /** Label for the proposed value. @default "Proposed" */
  proposedLabel?: string;
};

/**
 * Two values shown side by side to explain a change in a conversation.
 *
 * Use when:
 * - showing the current and proposed values in an agent's request
 * - showing the previous and saved values after a change
 *
 * @kind layout
 */
export function ChangeComparison({ current, proposed, currentLabel = "Current", proposedLabel = "Proposed" }: ChangeComparisonProps) {
  return (
    <dl className="flex items-stretch gap-2">
      <div className="grid min-w-0 flex-1 content-start gap-1 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{currentLabel}</dt>
        <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{current}</dd>
      </div>
      <div aria-hidden className="flex shrink-0 items-center text-ink-muted"><ArrowRightIcon className="size-4" /></div>
      <div className="grid min-w-0 flex-1 content-start gap-1 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{proposedLabel}</dt>
        <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{proposed}</dd>
      </div>
    </dl>
  );
}
