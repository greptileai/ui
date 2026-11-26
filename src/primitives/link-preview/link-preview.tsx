"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { useId, type ReactElement, type ReactNode } from "react";

export type LinkPreviewProps = {
  /** Where the link goes. It renders a plain `<a href>`, so following it loads the page rather than a client-side route. */
  href: string;
  /** The link's text, which screen readers read as its name, such as "PR #47". */
  children: ReactNode;
  /** The destination's name, such as the page's title or the pull request's. */
  title: string;
  /**
   * A line of detail under the title, such as "greptileai/ui · #47".
   * @default undefined
   */
  description?: string;
  /**
   * Where the destination is, such as "github.com", shown after the description.
   * @default undefined
   */
  source?: string;
  /**
   * An image of the destination across the top of the preview, cropped to 16:9: an `<img>` with alt text, such as a
   * screenshot of the page. The app supplies it.
   * @default undefined
   */
  media?: ReactElement;
  /**
   * Opens the preview on first render, for stories and screenshots.
   * @default false
   */
  defaultOpen?: boolean;
};

/**
 * A link in running text that shows a preview of where it goes, such as the page's title, a line of detail and an
 * image, when people hover over or focus it. The preview is extra: it doesn't open on touch screens, screen readers
 * read only the link, and nothing in it can be clicked, so everything it shows must also be at the destination.
 *
 * Use when:
 * - linking to a website, pull request or document in text, such as an agent's reply, and the app has its title or an
 * image of it
 *
 * Don't use when:
 * - a short label for a button or other element: use Tooltip
 * - details people need, or anything they must click, such as a link or a button: use Popover
 * - showing something an agent made, with a button that opens it: use ArtifactCard
 *
 * @kind overlay
 */
export function LinkPreview({ href, children, title, description, source, media, defaultOpen }: LinkPreviewProps) {
  const triggerId = useId();

  return (
    <BasePreviewCard.Root defaultOpen={defaultOpen} defaultTriggerId={triggerId}>
      <BasePreviewCard.Trigger
        id={triggerId}
        href={href}
        className="rounded-sm text-info underline underline-offset-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      >
        {children}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        {/* Base UI takes sideOffset in pixels, so this repeats the space-2 token. */}
        <BasePreviewCard.Positioner align="start" sideOffset={8}>
          <BasePreviewCard.Popup className="grid w-sm max-w-(--available-width) origin-(--transform-origin) overflow-hidden rounded-lg border border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            {media && <div className="aspect-16/9 bg-surface-muted *:block *:size-full *:object-cover">{media}</div>}
            <div className="flex items-center gap-2 p-3">
              <div className="min-w-0 flex-1">
                <p className="text-body wrap-anywhere">{title}</p>
                {(description || source) && (
                  <p className="mt-1 text-caption text-ink-muted wrap-anywhere">
                    {description}
                    {description && source && " · "}
                    {source}
                  </p>
                )}
              </div>
              <ExternalIcon />
            </div>
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}

/** A box with an arrow leaving it: the link goes to another page. */
function ExternalIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4 shrink-0">
      <path d="M13 9.5V13a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h3.5M9.5 2H14v4.5M14 2 7.5 8.5" />
    </svg>
  );
}
