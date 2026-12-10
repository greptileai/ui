"use client";

import { BrowserIcon, CodeIcon, FileTextIcon, ImageIcon, VideoCameraIcon } from "@phosphor-icons/react/ssr";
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
  /** What the agent made: `code`, `image`, `video`, `preview` (a running app or website) or `document`. It picks the icon and the open button's label. */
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
   * text, a `<video>`, or a screenshot of the website. The app supplies it. The open button then sits beside the
   * title, as the card's primary action.
   * @default undefined
   */
  media?: ReactElement;
  /**
   * Opens the artifact in the app's own viewer. Without it, the card has no open button.
   * @default undefined
   */
  onOpen?: () => void;
  /**
   * Copies the artifact's media to the clipboard. Shown in the top-right corner of `media` on hover and focus.
   * @default undefined
   */
  onCopy?: () => void;
  /**
   * Downloads the artifact. Shown in the top-right corner of `media` on hover and focus.
   * @default undefined
   */
  onDownload?: () => void;
};

/**
 * Something an agent made, such as code, an image, a video, a preview or a document, shown in the conversation with a
 * button that opens it.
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
export function ArtifactCard({ kind, title, description, icon, media, onOpen, onCopy, onDownload }: ArtifactCardProps) {
  const { label, Icon } = kinds[kind];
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
    >
      {!media && open && <div className="flex justify-end">{open}</div>}
    </AgentCard>
  );
}
