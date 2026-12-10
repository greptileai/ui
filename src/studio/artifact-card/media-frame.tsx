"use client";

import { CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react/ssr";
import type { ReactElement } from "react";
import { Button } from "../../primitives/button/button";

export type MediaFrameProps = {
  /** The media element (`<img>`, `<video>`, or preview) rendered inside the 16:9 frame. */
  media: ReactElement;
  /** Accessible name of the media, used for the action button labels. */
  label: string;
  /**
   * Copies the media to the clipboard. Shown in the top-right corner on hover and focus.
   * @default undefined
   */
  onCopy?: () => void;
  /**
   * Downloads the media. Shown in the top-right corner on hover and focus.
   * @default undefined
   */
  onDownload?: () => void;
};

/**
 * Wraps a 16:9 media element with a strict top-right hover/focus action bar for copy and download.
 */
export function MediaFrame({ media, label, onCopy, onDownload }: MediaFrameProps) {
  if (!onCopy && !onDownload) return media;
  return (
    <div className="group/media relative size-full">
      <div className="size-full *:block *:size-full *:object-cover">{media}</div>
      <div className="pointer-events-none absolute top-2 right-2 z-10 flex items-center gap-1 rounded-md border border-line bg-surface p-1 opacity-0 shadow-surface-raised transition-opacity ease-standard duration-standard group-hover/media:pointer-events-auto group-hover/media:opacity-100 group-focus-within/media:pointer-events-auto group-focus-within/media:opacity-100 pointer-coarse:pointer-events-auto pointer-coarse:opacity-100">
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
    </div>
  );
}
