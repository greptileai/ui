"use client";

import { useState, type ReactElement, type ReactNode } from "react";
import { ArrowRightIcon, CheckIcon, CopyIcon, DownloadSimpleIcon, PaperPlaneRightIcon } from "@phosphor-icons/react/ssr";
import { cx } from "../../cx";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";
import * as Collapsible from "../../primitives/collapsible/collapsible";
import * as InputGroup from "../../primitives/input-group/input-group";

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
   * Media for the current state, such as an original `<img>` or `<video>`, cropped to 16:9.
   * @default undefined
   */
  currentMedia?: ReactElement;
  /**
   * Media for the proposed state, such as an updated `<img>` or `<video>`, cropped to 16:9.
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
  /**
   * Accepts the proposed change. When `onAccept` or `onModify` is given, the comparison is framed in a card with
   * Accept and Modify actions underneath.
   * @default undefined
   */
  onAccept?: () => void;
  /**
   * Requests changes to the proposed result. Clicking Modify reveals a text area and Send button that calls this with
   * the entered feedback. May return a promise; the text is kept if it rejects.
   * @default undefined
   */
  onModify?: (feedback: string) => void | Promise<void>;
  /**
   * Placeholder text inside the Modify feedback text area.
   * @default "Describe what to change..."
   */
  modifyPlaceholder?: string;
  /**
   * Label for the current value. Defaults to `"Original"` when media is shown, otherwise `"Current"`.
   * @default undefined
   */
  currentLabel?: string;
  /**
   * Label for the proposed value. Defaults to `"Updated"` when media is shown, otherwise `"Proposed"`.
   * @default undefined
   */
  proposedLabel?: string;
  /**
   * `raised` keeps the card's soft elevation shadow. `flat` removes it while keeping the hairline border.
   * @default "raised"
   */
  elevation?: "raised" | "flat";
};

type MediaCardProps = {
  label: string;
  tone: "neutral" | "info";
  media?: ReactElement;
  description?: ReactNode;
  elevation: "raised" | "flat";
  onOpen?: () => void;
  onCopy?: () => void;
  onDownload?: () => void;
};

function MediaComparisonCard({ label, tone, media, description, elevation, onOpen, onCopy, onDownload }: MediaCardProps) {
  const isInteractiveMedia = media?.type === "video";
  return (
    <div className="relative flex min-w-0 flex-1 flex-col">
      <figure
        className={cx(
          "flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-line bg-surface",
          elevation === "raised" && "shadow-surface-raised",
        )}
      >
        {media && (
          <div
            className={
              isInteractiveMedia
                ? "relative z-20 aspect-16/9 overflow-hidden bg-surface-muted *:block *:size-full *:object-cover"
                : "aspect-16/9 overflow-hidden bg-surface-muted *:block *:size-full *:object-cover"
            }
          >
            {media}
          </div>
        )}
        <figcaption className="flex flex-col gap-0.5 px-3 py-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center">
              <Badge size="sm" tone={tone}>{label}</Badge>
            </div>
            {(onCopy || onDownload) && (
              <div className="relative z-20 flex shrink-0 items-center gap-0.5">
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
          </div>
          {description !== undefined && (
            <div className="whitespace-pre-wrap text-caption text-ink-muted wrap-anywhere">{description}</div>
          )}
        </figcaption>
      </figure>
      {onOpen && (
        <button
          type="button"
          aria-label={`Open ${label}`}
          onClick={onOpen}
          className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
        />
      )}
    </div>
  );
}

/**
 * Two values or visual captures shown side by side to explain a change in a conversation.
 *
 * Use when:
 * - showing the current and proposed values in an agent's request
 * - showing the previous and saved values after a change
 * - comparing original and updated screenshots or videos side by side, optionally with Accept and Modify actions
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
  onAccept,
  onModify,
  modifyPlaceholder = "Describe what to change...",
  currentLabel,
  proposedLabel,
  elevation = "raised",
}: ChangeComparisonProps) {
  const [modifying, setModifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");
  const hasMedia = currentMedia !== undefined || proposedMedia !== undefined;
  const resolvedCurrentLabel = currentLabel ?? (hasMedia ? "Original" : "Current");
  const resolvedProposedLabel = proposedLabel ?? (hasMedia ? "Updated" : "Proposed");

  const submitModify = async () => {
    const trimmed = feedback.trim();
    if (!trimmed || !onModify || submitting) return;
    setSubmitting(true);
    try {
      await onModify(trimmed);
      setFeedback("");
      setModifying(false);
    } catch {
      // Keep the entered feedback when the caller rejects so the user can retry.
    } finally {
      setSubmitting(false);
    }
  };

  const body = hasMedia ? (
    <div className="@container">
      <div className="flex flex-col items-stretch gap-2 @sm:flex-row">
        <MediaComparisonCard
          label={resolvedCurrentLabel}
          tone="neutral"
          media={currentMedia}
          description={current}
          elevation={elevation}
          onOpen={onCurrentOpen}
          onCopy={onCurrentCopy}
          onDownload={onCurrentDownload}
        />
        <div aria-hidden className="flex shrink-0 items-center justify-center text-ink-muted">
          <ArrowRightIcon className="size-4 rotate-90 @sm:rotate-0" />
        </div>
        <MediaComparisonCard
          label={resolvedProposedLabel}
          tone="info"
          media={proposedMedia}
          description={proposed}
          elevation={elevation}
          onOpen={onProposedOpen}
          onCopy={onProposedCopy}
          onDownload={onProposedDownload}
        />
      </div>
    </div>
  ) : (
    <dl className="flex items-stretch gap-2">
      <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{resolvedCurrentLabel}</dt>
        {current !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{current}</dd>}
      </div>
      <div aria-hidden className="flex shrink-0 items-center text-ink-muted">
        <ArrowRightIcon className="size-4" />
      </div>
      <div className="grid min-w-0 flex-1 content-start gap-2 rounded-lg border border-line bg-surface-muted p-3">
        <dt className="text-caption text-ink-muted">{resolvedProposedLabel}</dt>
        {proposed !== undefined && <dd className="whitespace-pre-wrap text-body text-ink wrap-anywhere">{proposed}</dd>}
      </div>
    </dl>
  );

  if (!onAccept && !onModify) return body;

  if (!onModify) {
    return (
      <div
        className={cx(
          "grid gap-3 rounded-xl border border-line bg-surface p-3",
          elevation === "raised" && "shadow-surface-raised",
        )}
      >
        {body}
        <div className="flex items-center justify-end gap-2">
          <Button type="button" size="sm" variant="primary" onClick={onAccept}>
            <CheckIcon aria-hidden className="size-4" />
            Accept
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cx(
        "grid gap-3 rounded-xl border border-line bg-surface p-3",
        elevation === "raised" && "shadow-surface-raised",
      )}
    >
      {body}
      <Collapsible.Root
        open={modifying}
        onOpenChange={(nextOpen) => {
          setModifying(nextOpen);
          if (!nextOpen) setFeedback("");
        }}
      >
        <div className="flex w-full items-center justify-end gap-2">
          <Collapsible.Trigger size="sm" variant="secondary" disabled={submitting}>
            Modify
          </Collapsible.Trigger>
          {onAccept && (
            <Button type="button" size="sm" variant="primary" disabled={submitting} onClick={onAccept}>
              <CheckIcon aria-hidden className="size-4" />
              Accept
            </Button>
          )}
        </div>
        <Collapsible.Panel>
          <InputGroup.Root size="md">
            <InputGroup.Textarea
              aria-label="Modification feedback"
              rows={2}
              placeholder={modifyPlaceholder}
              value={feedback}
              disabled={submitting}
              onChange={(event) => setFeedback(event.target.value)}
            />
            <InputGroup.Addon align="block-end">
              <div className="flex w-full items-center justify-end gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="primary"
                  loading={submitting}
                  disabled={feedback.trim().length === 0}
                  leadingIcon={<PaperPlaneRightIcon aria-hidden className="size-4" />}
                  onClick={() => {
                    void submitModify();
                  }}
                >
                  Send
                </Button>
              </div>
            </InputGroup.Addon>
          </InputGroup.Root>
        </Collapsible.Panel>
      </Collapsible.Root>
    </div>
  );
}
