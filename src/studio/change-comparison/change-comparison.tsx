import type { ReactElement, ReactNode } from "react";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";

export type ChangeComparisonProps = {
  /**
   * The current value or caption.
   * @default undefined
   */
  current?: ReactNode;
  /**
   * The proposed value or caption.
   * @default undefined
   */
  proposed?: ReactNode;
  /**
   * Media for the current state, such as a before `<img>` or `<video>`, cropped to 16:9.
   * @default undefined
   */
  currentMedia?: ReactElement;
  /**
   * Media for the proposed state, such as an after `<img>` or `<video>`, cropped to 16:9.
   * @default undefined
   */
  proposedMedia?: ReactElement;
  /** Label for the current value. @default "Current" */
  currentLabel?: string;
  /** Label for the proposed value. @default "Proposed" */
  proposedLabel?: string;
};

/**
 * Two values or visual captures shown side by side to explain a change in a conversation.
 *
 * Use when:
 * - showing the current and proposed values in an agent's request
 * - showing the previous and saved values after a change
 * - comparing before and after screenshots or videos side by side
 *
 * @kind layout
 */
export function ChangeComparison({
  current,
  proposed,
  currentMedia,
  proposedMedia,
  currentLabel = "Current",
  proposedLabel = "Proposed",
}: ChangeComparisonProps) {
  const hasMedia = currentMedia !== undefined || proposedMedia !== undefined;
  return (
    <div className={hasMedia ? "@container" : undefined}>
      <dl className={hasMedia ? "flex flex-col items-stretch gap-2 @sm:flex-row" : "flex items-stretch gap-2"}>
        <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
          <dt className="text-caption text-ink-muted">{currentLabel}</dt>
          {currentMedia && (
            <dd className="aspect-16/9 overflow-hidden rounded-md bg-surface *:block *:size-full *:object-cover">
              {currentMedia}
            </dd>
          )}
          {current !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{current}</dd>}
        </div>
        <div aria-hidden className={hasMedia ? "flex shrink-0 items-center justify-center text-ink-muted" : "flex shrink-0 items-center text-ink-muted"}>
          <ArrowRightIcon className={hasMedia ? "size-4 rotate-90 @sm:rotate-0" : "size-4"} />
        </div>
        <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
          <dt className="text-caption text-ink-muted">{proposedLabel}</dt>
          {proposedMedia && (
            <dd className="aspect-16/9 overflow-hidden rounded-md bg-surface *:block *:size-full *:object-cover">
              {proposedMedia}
            </dd>
          )}
          {proposed !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{proposed}</dd>}
        </div>
      </dl>
    </div>
  );
}
