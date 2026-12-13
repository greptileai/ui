"use client";

import { PreviewCard as BasePreviewCard } from "@base-ui/react/preview-card";
import { ArrowSquareOutIcon } from "@phosphor-icons/react/ssr";
import { useId, type ReactElement, type ReactNode } from "react";
import { hoverOpenDelay, panelPopupOffset } from "../../constants";
import { Link } from "../../link";
import * as Item from "../item/item";

export type LinkPreviewProps = {
  /** Where the link goes. It renders with the app's link component (see `LinkProvider`), so the app's router follows it. */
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
 * - linking from running text without a preview: use InlineLink
 * - a short label for a button or other element: use Tooltip
 * - details people need, or anything they must click, such as a link or a button: use Popover
 *
 * @kind overlay
 */
export function LinkPreview({ href, children, title, description, source, media, defaultOpen }: LinkPreviewProps) {
  const triggerId = useId();

  return (
    <BasePreviewCard.Root defaultOpen={defaultOpen} defaultTriggerId={triggerId}>
      <BasePreviewCard.Trigger
        id={triggerId}
        render={<Link href={href} />}
        delay={hoverOpenDelay}
        className="rounded-sm text-info underline underline-offset-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
      >
        {children}
      </BasePreviewCard.Trigger>
      <BasePreviewCard.Portal>
        <BasePreviewCard.Positioner align="start" sideOffset={panelPopupOffset}>
          <BasePreviewCard.Popup className="flex w-sm max-w-(--available-width) origin-(--transform-origin) flex-wrap items-center gap-x-2 gap-y-3 overflow-hidden rounded-xl border border-line bg-surface p-3 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
            {media && <Item.Header>{media}</Item.Header>}
            <Item.Content>
              <Item.Title>{title}</Item.Title>
              {(description || source) && (
                <Item.Description>
                  {description}
                  {description && source && " · "}
                  {source}
                </Item.Description>
              )}
            </Item.Content>
            <Item.Actions>
              <ArrowSquareOutIcon aria-hidden className="size-4 shrink-0" />
            </Item.Actions>
          </BasePreviewCard.Popup>
        </BasePreviewCard.Positioner>
      </BasePreviewCard.Portal>
    </BasePreviewCard.Root>
  );
}
