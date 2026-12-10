"use client";

import { ImageBrokenIcon } from "@phosphor-icons/react/ssr";
import { useState } from "react";
import { cx } from "../../cx";

const fitClasses = {
  cover: "object-cover",
  contain: "object-contain",
} as const;

export type MediaImageProps = {
  /** What the image shows, read by screen readers. Pass `""` only for a purely decorative image. */
  alt: string;
  /**
   * The image URL. Leave it out while the image is still being generated or its URL is still loading: the sweeping
   * shine shows until a `src` arrives and finishes loading.
   * @default undefined
   */
  src?: string;
  /**
   * `fill` takes the full size of a parent that sets one, such as a 16:9 card frame or a thumbnail. `intrinsic` sits
   * in text at the image's own size within its container and reserves a 16:9 frame while loading.
   * @default "fill"
   */
  layout?: "fill" | "intrinsic";
  /**
   * `cover` crops the image to fill its box, `contain` shows all of it.
   * @default "cover"
   */
  fit?: keyof typeof fitClasses;
  /**
   * Waits to fetch the image until it nears the viewport.
   * @default true
   */
  lazy?: boolean;
  /**
   * Sends no `Referer` header with the request, for images from untrusted hosts such as links in Markdown.
   * @default false
   */
  noReferrer?: boolean;
  /**
   * Called once the image has loaded.
   * @default undefined
   */
  onLoad?: () => void;
  /**
   * Called when the image fails to load, so the app can show a fallback such as a link.
   * @default undefined
   */
  onError?: () => void;
};

/**
 * An image that shows a sweeping shine in its place while it is generated or loads, then fades in.
 *
 * Use when:
 * - showing any content image: a generated or attached image, a screenshot, a Markdown image, a thumbnail
 * - an image is still being generated and has no URL yet
 *
 * Don't use when:
 * - showing a person's or agent's photo: use Avatar
 * - reserving space for text, a list row or a card while its data loads: use Skeleton
 *
 * @kind layout
 */
export function MediaImage({
  alt,
  src,
  layout = "fill",
  fit = "cover",
  lazy = true,
  noReferrer = false,
  onLoad,
  onError,
}: MediaImageProps) {
  return (
    <MediaImageFrame
      key={src ?? ""}
      alt={alt}
      src={src}
      layout={layout}
      fit={fit}
      lazy={lazy}
      noReferrer={noReferrer}
      onLoad={onLoad}
      onError={onError}
    />
  );
}

function MediaImageFrame({
  alt,
  src,
  layout = "fill",
  fit = "cover",
  lazy = true,
  noReferrer = false,
  onLoad,
  onError,
}: MediaImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "failed">("loading");
  const loaded = src !== undefined && status === "loaded";
  const failed = src !== undefined && status === "failed";
  const loading = !loaded && !failed;
  const fill = layout === "fill";
  const markLoaded = () => {
    if (!src || status === "loaded") return;
    setStatus("loaded");
    onLoad?.();
  };
  const markFailed = () => {
    if (!src || status === "failed") return;
    setStatus("failed");
    onError?.();
  };
  return (
    <span
      aria-busy={loading || undefined}
      className={cx(
        "relative block overflow-hidden",
        fill ? "size-full" : loaded ? "max-h-full max-w-full" : "aspect-16/9 w-full max-w-3xs rounded-lg",
      )}
    >
      {src && !failed && (
        <img
          ref={(node) => {
            if (!node?.complete) return;
            if (node.naturalWidth > 0) markLoaded();
            else markFailed();
          }}
          alt={alt}
          src={src}
          loading={lazy ? "lazy" : "eager"}
          referrerPolicy={noReferrer ? "no-referrer" : undefined}
          onLoad={markLoaded}
          onError={markFailed}
          className={cx(
            "block transition-opacity ease-standard duration-standard",
            fitClasses[fit],
            fill ? "size-full" : "max-h-full max-w-full",
            loaded ? "opacity-100" : "opacity-0",
          )}
        />
      )}
      {loading && <span aria-hidden className="pointer-events-none absolute inset-0 surface-shimmer" />}
      {failed && (
        <span
          aria-hidden={alt === "" || undefined}
          className="absolute inset-0 flex items-center justify-center bg-surface-muted text-ink-muted"
        >
          <ImageBrokenIcon aria-hidden className="size-5" />
          {alt !== "" && <span className="sr-only">{alt}</span>}
        </span>
      )}
    </span>
  );
}
