"use client";

import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { Link } from "../../link";

const variantClasses = {
  plain: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-sm px-2 py-1",
  card: "flex w-full max-w-sm min-w-0 flex-wrap items-center gap-x-2 overflow-hidden rounded-xl border border-line bg-surface px-3 pt-3 text-ink *:not-data-item-part:basis-full",
} as const;

const elevationClasses = {
  raised: "shadow-surface-raised",
  flat: "",
} as const;

const cardDensityClasses = {
  default: "gap-y-3 pb-3",
  compact: "gap-y-2 pb-2",
} as const;

type Variant = keyof typeof variantClasses;
type Density = keyof typeof cardDensityClasses;

const VariantContext = createContext<Variant>("plain");
const DensityContext = createContext<Density>("default");

const linkClasses =
  "text-ink no-underline outline-none transition-colors ease-standard duration-standard hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

export type RootProps = {
  /**
   * `plain` for a row in a list or a section heading. `card` for a bordered box that stands on its own, such as a card
   * in a conversation: it can open with a Header, and anything after Media, Content and Actions goes on its own line
   * underneath.
   * @default "plain"
   */
  variant?: Variant;
  /**
   * `raised` adds the card surface shadow. `flat` removes the shadow while keeping the hairline border, for routine or
   * resolved cards. Applies to `variant="card"`.
   * @default "raised"
   */
  elevation?: keyof typeof elevationClasses;
  /**
   * `compact` tightens vertical spacing inside `variant="card"`, such as media card footers.
   * @default "default"
   */
  density?: Density;
  /**
   * Where the row goes when it's clicked. The whole row becomes one link, rendered with the app's router (see
   * LinkProvider). Without it the row is plain, and anything clickable goes in Actions.
   * @default undefined
   */
  href?: string;
  children: ReactNode;
};

/**
 * One row of content: a title with optional media before it, a description under it, and actions beside it. The whole
 * row can be a link.
 *
 * Use when:
 * - a row in a list people scan or open: a notification, a recent run, a search result
 * - a section's title with its actions beside it, such as Recent runs with View all
 * - leading a row with an Avatar, an icon or a status, and following it with buttons or a Menu
 * - a card that stands on its own, such as an agent's request in a conversation, with `variant="card"`
 *
 * Don't use when:
 * - a label and description for a control, such as a setting's switch: use Field
 * - a status word on its own, such as Draft or Overdue: use Badge
 * - a message that explains something, such as why a save failed: use Alert
 * - a file in the conversation composer, with its upload state: use Attachment
 * - a link in the app's sidebar navigation: use SidebarItem
 * - comparing records that share the same fields, in aligned columns: use Table
 * - framing multiple controls or content blocks on one surface: use Card
 *
 * @kind layout
 */
export function Root({ variant = "plain", elevation = "raised", density = "default", href, children }: RootProps) {
  const Tag = variant === "card" ? "article" : "div";
  const rootClasses = cx(
    variantClasses[variant],
    variant === "card" && elevationClasses[elevation],
    variant === "card" && cardDensityClasses[density],
  );
  return (
    <VariantContext.Provider value={variant}>
      <DensityContext.Provider value={density}>
        {href === undefined ? (
          <Tag className={rootClasses}>{children}</Tag>
        ) : (
          <Link href={href} className={cx(rootClasses, linkClasses)}>
            {children}
          </Link>
        )}
      </DensityContext.Provider>
    </VariantContext.Provider>
  );
}

export type HeaderProps = { children: ReactNode };

/**
 * A picture across the top of a card, edge to edge and cropped to 16:9: an `<img>` with alt text, or an `<iframe>` with
 * a title, such as a screenshot of a website. Put it first, in a `card` or a box with the card's padding.
 */
export function Header({ children }: HeaderProps) {
  return (
    <div data-item-part className="-mx-3 -mt-3 aspect-16/9 grow basis-full bg-surface-muted *:block *:size-full *:object-cover">
      {children}
    </div>
  );
}

const mediaClasses = {
  plain: "inline-flex shrink-0 items-center gap-1",
  card: "flex size-6 shrink-0 self-start items-center justify-center text-ink-muted",
} as const;

export type MediaProps = { children: ReactNode };

/**
 * What leads the row, before Content: an Avatar, an icon, or a status such as an unread dot. In a card it's a muted 24px
 * slot for a 16px icon, and screen readers skip it, so the icon must only decorate.
 */
export function Media({ children }: MediaProps) {
  const variant = useContext(VariantContext);
  return (
    <span data-item-part aria-hidden={variant === "card" || undefined} className={mediaClasses[variant]}>
      {children}
    </span>
  );
}

export type ContentProps = { children: ReactNode };

/** The title and description, stacked. It takes the room the actions leave. */
export function Content({ children }: ContentProps) {
  const density = useContext(DensityContext);
  return (
    <div data-item-part className={cx("flex min-w-0 grow basis-2/5 flex-col", density === "compact" ? "gap-0.5" : "gap-1")}>
      {children}
    </div>
  );
}

const headingTags = { 2: "h2", 3: "h3", 4: "h4", 5: "h5", 6: "h6" } as const;

const titleSizeClasses = {
  sm: "text-caption font-medium",
  md: "text-body",
} as const;

const titleToneClasses = {
  ink: "text-ink",
  muted: "text-ink-muted",
} as const;

export type TitleProps = {
  /**
   * Makes the title a heading of this level, for a row that heads a section. Leave it out for a row in a list.
   * @default undefined
   */
  level?: keyof typeof headingTags;
  /**
   * `md` for a row's title, `sm` for a small section heading.
   * @default "md"
   */
  size?: keyof typeof titleSizeClasses;
  /**
   * `muted` for a row that matters less, such as a notification that's been read.
   * @default "ink"
   */
  tone?: keyof typeof titleToneClasses;
  /**
   * Truncates long titles to a single line with an ellipsis.
   * @default false
   */
  truncate?: boolean;
  children: ReactNode;
};

export function Title({ level, size = "md", tone = "ink", truncate = false, children }: TitleProps) {
  const Tag = level === undefined ? "span" : headingTags[level];
  return (
    <Tag className={cx("min-w-0", truncate ? "truncate" : "break-words", titleSizeClasses[size], titleToneClasses[tone])}>
      {children}
    </Tag>
  );
}

const descriptionClasses = {
  plain: "min-w-0 break-words text-caption text-ink-muted",
  card: "min-w-0 break-words text-caption whitespace-pre-line text-ink-muted",
} as const;

const compactDescriptionClasses = "min-w-0 truncate text-micro text-ink-muted";

export type DescriptionProps = { children: ReactNode };

/** A line or two of detail under the title, such as who did something and when. In a card, line breaks in it are kept. */
export function Description({ children }: DescriptionProps) {
  const variant = useContext(VariantContext);
  const density = useContext(DensityContext);
  return <span className={density === "compact" ? compactDescriptionClasses : descriptionClasses[variant]}>{children}</span>;
}

export type ActionsProps = { children: ReactNode };

/** Buttons or a Menu at the end of the row. Don't use with `href`: a link can't hold other controls. */
export function Actions({ children }: ActionsProps) {
  return (
    <div data-item-part className="flex flex-wrap items-center gap-2">
      {children}
    </div>
  );
}
