"use client";

import { BrowserIcon, CodeIcon, CopyIcon, DownloadSimpleIcon, FileTextIcon, ImageIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
import type { ReactElement, ReactNode } from "react";
import { Button } from "../../primitives/button/button";
import { AgentCard } from "../agent-card/agent-card";
import { MediaFrame } from "./media-frame";

const kinds = {
  code: { label: "Open code", Icon: CodeIcon },
  image: { label: "Open image", Icon: ImageIcon },
  video: { label: "Open video", Icon: VideoCameraIcon },
  preview: { label: "Open preview", Icon: BrowserIcon },
  document: { label: "Open document", Icon: FileTextIcon },
} as const;

export type ArtifactCardProps = {
  /** What the agent made: `code`, `image`, `video`, `preview` (a running app or website) or `document`. It picks the icon and the open action's label. */
  kind: keyof typeof kinds;
  /** The artifact's name, such as "Checkout flow.png" */
  title: string;
  /**
   * A line of detail under the title, such as "3 files updated" or "Image · 1280 × 800".
   * @default undefined
   */
  description?: string;
  /**
   * A 16px icon before the title, in place of the kind's icon. A card with `media` shows no icon unless given one.
   * It's decorative, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * A preview of the artifact across the top of the card, cropped to 16:9, such as an `<img>` of the image with alt
   * text, a `<video>`, or a screenshot of the website. The app supplies it. For `image` and `video`, clicking the card
   * opens it and `onCopy`/`onDownload` sit beside the title; for `preview`, the open button sits beside the title.
   * @default undefined
   */
  media?: ReactElement;
  /**
   * Opens the artifact in the app's own viewer. On `image` and `video` cards with `media`, clicking the card opens it;
   * on other cards, this renders the open button.
   * @default undefined
   */
  onOpen?: () => void;
  /**
   * Copies the artifact's media to the clipboard. Shown beside the title on `image` and `video` cards with `media`,
   * or in the top-right corner of `media` on hover and focus for other kinds.
   * @default undefined
   */
  onCopy?: () => void;
  /**
   * Downloads the artifact. Shown beside the title on `image` and `video` cards with `media`,
   * or in the top-right corner of `media` on hover and focus for other kinds.
   * @default undefined
   */
  onDownload?: () => void;
  /**
   * Shows a sweeping shine across the 16:9 media frame while an `image` or `video` artifact is generating or loading.
   * Keeps any supplied `media` mounted underneath so `<img>` load events still fire, and hides click-to-open and
   * copy/download actions until ready.
   * @default false
   */
  loading?: boolean;
  /**
   * `raised` keeps the card's soft elevation shadow. `flat` removes it while keeping the hairline border.
   * @default "raised"
   */
  elevation?: "raised" | "flat";
};

/**
 * Something an agent made, such as code, an image, a video, a preview or a document, shown in the conversation.
 *
 * Use when:
 * - an agent produced code, an image, a video, a running preview or a document
 * - showing a preview of it, such as the image itself, a video player, or a screenshot of the website, with its name underneath
 * - the app can open the result in its own viewer
 *
 * Don't use when:
 * - reporting a tool the agent ran: use ToolCall
 *
 * @kind layout
 */
export function ArtifactCard({
  kind,
  title,
  description,
  icon,
  media,
  onOpen,
  onCopy,
  onDownload,
  loading = false,
  elevation = "raised",
}: ArtifactCardProps) {
  const { label, Icon } = kinds[kind];
  const isMediaCard = (kind === "image" || kind === "video") && (media !== undefined || loading);

  if (isMediaCard) {
    const baseMedia = media ? (
      kind === "video" ? (
        <div className="relative z-20 size-full *:block *:size-full *:object-cover">{media}</div>
      ) : (
        <div className="size-full *:block *:size-full *:object-cover">{media}</div>
      )
    ) : null;
    const cardMedia = loading ? (
      <div className="relative size-full">
        {baseMedia && (
          <div aria-hidden className="pointer-events-none size-full">
            {baseMedia}
          </div>
        )}
        <div aria-hidden className="absolute inset-0 z-30 surface-shimmer" />
      </div>
    ) : (
      (baseMedia ?? undefined)
    );
    const mediaActions = !loading && (onCopy || onDownload) && (
      <div className="relative z-20 flex items-center gap-0.5">
        {onCopy && (
          <Button type="button" size="icon" variant="ghost" aria-label={`Copy ${title}`} onClick={onCopy}>
            <CopyIcon aria-hidden className="size-4" />
          </Button>
        )}
        {onDownload && (
          <Button type="button" size="icon" variant="ghost" aria-label={`Download ${title}`} onClick={onDownload}>
            <DownloadSimpleIcon aria-hidden className="size-4" />
          </Button>
        )}
      </div>
    );
    return (
      <div className="relative w-full max-w-3xs" aria-busy={loading || undefined}>
        <AgentCard
          kind="result"
          title={title}
          description={description}
          icon={icon}
          media={cardMedia}
          action={mediaActions}
          elevation={elevation}
          compact
        />
        {!loading && onOpen && (
          <button
            type="button"
            aria-label={`${label}: ${title}`}
            onClick={onOpen}
            className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
          />
        )}
      </div>
    );
  }

  const open = onOpen && (
    <Button type="button" size="sm" variant={media ? "primary" : "secondary"} onClick={onOpen}>
      {label}
    </Button>
  );
  const preview = media && <MediaFrame media={media} label={title} onCopy={onCopy} onDownload={onDownload} />;
  return (
    <AgentCard
      kind="result"
      title={title}
      description={description}
      icon={media ? icon : (icon ?? <Icon aria-hidden className="size-4" />)}
      media={preview}
      action={media ? open : undefined}
      elevation={elevation}
    >
      {!media && open && <div className="flex justify-end">{open}</div>}
    </AgentCard>
  );
}
