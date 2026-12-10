"use client";

import type { ReactElement, ReactNode } from "react";
import { ArrowRightIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";

export type ChangeComparisonProps = {
  /**
   * The current value or optional description under `currentMedia`.
   * @default undefined
   */
  current?: ReactNode;
  /**
   * The proposed value or optional description under `proposedMedia`.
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
  /**
   * Opens `currentMedia` in the app's viewer when the card is clicked.
   * @default undefined
   */
  onCurrentOpen?: () => void;
  /**
   * Copies `currentMedia` to the clipboard. Shown in the card footer.
   * @default undefined
   */
  onCurrentCopy?: () => void;
  /**
   * Downloads `currentMedia`. Shown in the card footer.
   * @default undefined
   */
  onCurrentDownload?: () => void;
  /**
   * Opens `proposedMedia` in the app's viewer when the card is clicked.
   * @default undefined
   */
  onProposedOpen?: () => void;
  /**
   * Copies `proposedMedia` to the clipboard. Shown in the card footer.
   * @default undefined
   */
  onProposedCopy?: () => void;
  /**
   * Downloads `proposedMedia`. Shown in the card footer.
   * @default undefined
   */
  onProposedDownload?: () => void;
  /** Label for the current value. @default "Current" */
  currentLabel?: string;
  /** Label for the proposed value. @default "Proposed" */
  proposedLabel?: string;
};

type MediaCardProps = {
  label: string;
  tone: "neutral" | "info";
  media?: ReactElement;
  description?: ReactNode;
  onOpen?: () => void;
  onCopy?: () => void;
  onDownload?: () => void;
};

function MediaComparisonCard({ label, tone, media, description, onOpen, onCopy, onDownload }: MediaCardProps) {
  return (
    <figure className="relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-surface-raised">
      {media && (
        <div className="aspect-16/9 overflow-hidden bg-surface-muted *:block *:size-full *:object-cover">
          {media}
        </div>
      )}
      <figcaption className="flex items-start justify-between gap-2 p-3">
        <div className="grid min-w-0 gap-1">
          <div>
            <Badge size="sm" tone={tone}>{label}</Badge>
          </div>
          {description !== undefined && (
            <p className="whitespace-pre-wrap text-caption text-ink-muted wrap-anywhere">{description}</p>
          )}
        </div>
        {(onCopy || onDownload) && (
          <div className="relative z-20 flex shrink-0 items-center gap-1">
            {onCopy && (
              <Button type="button" size="icon" variant="ghost" aria-label={`Copy ${label}`} onClick={onCopy}>
                <CopyIcon aria-hidden className="size-4" />
              </Button>
            )}
            {onDownload && (
              <Button type="button" size="icon" variant="ghost" aria-label={`Download ${label}`} onClick={onDownload}>
                <DownloadSimpleIcon aria-hidden className="size-4" />
              </Button>
            )}
          </div>
        )}
      </figcaption>
      {onOpen && (
        <button
          type="button"
          aria-label={`Open ${label}`}
          onClick={onOpen}
          className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        />
      )}
    </figure>
  );
}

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
  onCurrentOpen,
  onCurrentCopy,
  onCurrentDownload,
  onProposedOpen,
  onProposedCopy,
  onProposedDownload,
  currentLabel = "Current",
  proposedLabel = "Proposed",
}: ChangeComparisonProps) {
  const hasMedia = currentMedia !== undefined || proposedMedia !== undefined;
  if (hasMedia) {
    return (
      <div className="@container">
        <div className="flex flex-col items-stretch gap-2 @sm:flex-row">
          <MediaComparisonCard
            label={currentLabel}
            tone="neutral"
            media={currentMedia}
            description={current}
            onOpen={onCurrentOpen}
            onCopy={onCurrentCopy}
            onDownload={onCurrentDownload}
          />
          <div aria-hidden className="flex shrink-0 items-center justify-center text-ink-muted">
            <ArrowRightIcon className="size-4 rotate-90 @sm:rotate-0" />
          </div>
          <MediaComparisonCard
            label={proposedLabel}
            tone="info"
            media={proposedMedia}
            description={proposed}
            onOpen={onProposedOpen}
            onCopy={onProposedCopy}
            onDownload={onProposedDownload}
          />
        </div>
      </div>
    );
  }
  return (
    <dl className="flex items-stretch gap-2">
      <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{currentLabel}</dt>
        {current !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{current}</dd>}
      </div>
      <div aria-hidden className="flex shrink-0 items-center text-ink-muted">
        <ArrowRightIcon className="size-4" />
      </div>
      <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{proposedLabel}</dt>
        {proposed !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{proposed}</dd>}
      </div>
    </dl>
  );
}
