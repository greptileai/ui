"use client";

import type { ReactElement, ReactNode } from "react";
import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";

const kinds = {
  code: { label: "Open code", Icon: CodeIcon },
  image: { label: "Open image", Icon: ImageIcon },
  preview: { label: "Open preview", Icon: BrowserIcon },
  document: { label: "Open document", Icon: DocumentIcon },
} as const;

export type ArtifactCardProps = {
  /** What the agent made: `code`, `image`, `preview` (a running app or website) or `document`. It picks the icon and the open button's label. */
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
   * text, or a screenshot of the website. The app supplies it. The open button then sits beside the title, as the
   * card's primary action.
   * @default undefined
   */
  media?: ReactElement;
  /**
   * Opens the artifact in the app's own viewer. Without it, the card has no open button.
   * @default undefined
   */
  onOpen?: () => void;
};

/**
 * Something an agent made, such as code, an image, a preview or a document, shown in the conversation with a button
 * that opens it.
 *
 * Use when:
 * - an agent produced code, an image, a running preview or a document
 * - showing a preview of it, such as the image itself or a screenshot of the website, with its name underneath
 * - the app can open the result in its own viewer
 *
 * Don't use when:
 * - reporting a tool the agent ran: use ToolCall
 *
 * @kind layout
 */
export function ArtifactCard({ kind, title, description, icon, media, onOpen }: ArtifactCardProps) {
  const { label, Icon } = kinds[kind];
  const open = onOpen && (
    <Button type="button" size="sm" variant={media ? "primary" : "secondary"} onClick={onOpen}>
      {label}
    </Button>
  );
  return (
    <AgentCard
      title={title}
      description={description}
      icon={media ? icon : (icon ?? <Icon />)}
      media={media}
      action={media ? open : undefined}
    >
      {!media && open && <div className="flex justify-end">{open}</div>}
    </AgentCard>
  );
}

function CodeIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="m5 4.5-3.5 3.5 3.5 3.5M11 4.5l3.5 3.5-3.5 3.5M9.5 2.5l-3 11" />
    </svg>
  );
}

function ImageIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <rect x="2" y="3" width="12" height="10" rx="1" />
      <path d="m2 11 3.5-3.5 3 3 2-2L14 12" />
      <circle cx="10.5" cy="6" r="0.75" />
    </svg>
  );
}

function BrowserIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <rect x="2" y="3" width="12" height="10" rx="1" />
      <path d="M2 6h12" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M9.5 2h-5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h7a1 1 0 0 0 1-1V5Z" />
      <path d="M9.5 2v3h3M6 8.5h4M6 11h4" />
    </svg>
  );
}
