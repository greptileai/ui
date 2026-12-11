"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { Link, type LinkComponentProps } from "../../link";
import { strip, type Part } from "../../part";

const variantClasses = {
  plain: "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-sm px-2 py-1",
  card: "flex w-full max-w-sm min-w-0 flex-wrap items-center gap-x-2 overflow-hidden rounded-xl border border-line bg-surface px-3 pt-3 text-ink *:not-data-item-part:basis-full",
  tile: "flex w-full min-w-0 flex-col items-center gap-2 rounded-xl p-2 text-center",
  row: "flex w-full min-w-0 items-center gap-2 rounded-md text-start",
} as const;

const elevationClasses = {
  raised: "shadow-surface-raised",
  flat: "",
} as const;

const cardDensityClasses = {
  default: "gap-y-3 pb-3",
  compact: "gap-y-2 pb-2",
} as const;

const rowDensityClasses = {
  default: "px-2 py-1",
  comfortable: "px-2 py-1.5",
  spacious: "px-3 py-2",
} as const;

type Variant = keyof typeof variantClasses;
type Density = keyof typeof cardDensityClasses;
type RowDensity = keyof typeof rowDensityClasses;

const VariantContext = createContext<Variant>("plain");
const DensityContext = createContext<Density>("default");
const PhrasingContentContext = createContext(false);

const linkClasses =
  "text-ink no-underline outline-none transition-colors ease-standard duration-standard hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

type RootLook = {
  /**
   * `plain` for a row in a list or a section heading. `card` for a bordered box that stands on its own, such as a card
   * in a conversation: it can open with a Header, and anything after Media, Content and Actions goes on its own line
   * underneath. `tile` stacks media and a centered label for a grid, and `row` is a full-width start-aligned launcher.
   * @default "plain"
   */
  variant?: Variant;
  /**
   * `raised` adds the card surface shadow. `flat` removes the shadow while keeping the hairline border, for routine or
   * resolved cards. Applies to `variant="card"`.
   * @default "raised"
   */
  elevation?: keyof typeof elevationClasses;
  children: ReactNode;
};

type CardLook = {
  variant: "card";
  /**
   * `compact` tightens vertical spacing, such as for media card footers.
   * @default "default"
   */
  density?: Density;
};

type RowLook = {
  variant: "row";
  /**
   * `comfortable` uses 6px vertical and 8px horizontal padding for launchers,
   * and `spacious` uses 8px vertical and 12px horizontal padding for featured rows.
   * @default "default"
   */
  density?: RowDensity;
};

type DefaultRowOrTileLook = { variant: "row" | "tile"; density?: never };
type PlainLook = { variant?: "plain"; density?: never };

type ItemLink = Part<Pick<LinkComponentProps, "href" | "target" | "rel" | "id" | "aria-label">> & {
  /** The item's destination. External URLs and new-tab targets use browser navigation. */
  href: string;
  onClick?: never;
  disabled?: never;
};

type ItemAction = Part<Pick<BaseButton.Props, "onClick" | "disabled" | "id" | "aria-label">, "onClick"> & {
  /** Runs an action. Use Media and Content with phrasing content and no nested interactive controls. */
  onClick: NonNullable<BaseButton.Props["onClick"]>;
  href?: never;
  target?: never;
  rel?: never;
};

type StaticItem = Part<Pick<LinkComponentProps, "id" | "aria-label">> & {
  href?: never;
  target?: never;
  rel?: never;
  disabled?: never;
};

export type RootProps = RootLook & (
  ((CardLook | PlainLook) & (ItemLink | StaticItem)) |
  ((RowLook | DefaultRowOrTileLook) & (ItemLink | StaticItem | ItemAction))
);

/**
 * A title with optional media and description, arranged as a row, card or tile. The whole item can be a link, or a
 * row or tile can be an action button.
 *
 * Use when:
 * - a row in a list people scan or open: a notification, a recent run, a search result
 * - a section's title with its actions beside it, such as Recent runs with View all
 * - leading a row with an Avatar, an icon or a status, and following it with buttons or a Menu
 * - a card that stands on its own, such as an agent's request in a conversation, with `variant="card"`
 * - an app tile or launcher row that navigates with `href` or runs an action with `onClick`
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
export function Root({
  variant: itemVariant, elevation = "raised", density, href, onClick, disabled, target, rel, children, ...props
}: RootProps) {
  const variant = itemVariant ?? "plain";
  const Tag = variant === "card" ? "article" : "div";
  const phrasingContent = (variant === "row" || variant === "tile") && (href !== undefined || onClick !== undefined);
  const contentDensity = itemVariant === "card" ? density ?? "default" : "default";
  const rowDensity = itemVariant === "row" ? density ?? "default" : "default";
  const rootClasses = cx(
    variantClasses[variant],
    variant === "card" && elevationClasses[elevation],
    variant === "card" && cardDensityClasses[contentDensity],
    variant === "row" && rowDensityClasses[rowDensity],
  );
  return (
    <VariantContext.Provider value={variant}>
      <DensityContext.Provider value={contentDensity}>
        <PhrasingContentContext.Provider value={phrasingContent}>
          {href !== undefined ? (
            <Link {...strip(props)} href={href} target={target} rel={rel} className={cx(rootClasses, linkClasses)}>
              {children}
            </Link>
          ) : onClick ? (
            <BaseButton
              {...strip(props)}
              type="button"
              onClick={onClick}
              disabled={disabled}
              className={cx(rootClasses, linkClasses, "disabled:opacity-50 disabled:hover:bg-transparent")}
            >
              {children}
            </BaseButton>
          ) : (
            <Tag {...strip(props)} className={rootClasses}>{children}</Tag>
          )}
        </PhrasingContentContext.Provider>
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
  tile: "flex shrink-0 items-center justify-center",
  row: "flex size-5 shrink-0 items-center justify-center text-ink-muted",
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
  const variant = useContext(VariantContext);
  const density = useContext(DensityContext);
  const Tag = useContext(PhrasingContentContext) ? "span" : "div";
  if (variant === "row" || variant === "tile") {
    return (
      <Tag data-item-part className={cx("flex min-w-0 flex-col gap-0.5", variant === "row" && "flex-1")}>
        {children}
      </Tag>
    );
  }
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
   * Makes the title a heading of this level for an item that heads a section. Linked and action rows and tiles
   * always use a span.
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
  children: ReactNode;
};

export function Title({ level, size = "md", tone = "ink", children }: TitleProps) {
  const phrasingContent = useContext(PhrasingContentContext);
  const Tag = level === undefined || phrasingContent ? "span" : headingTags[level];
  return (
    <Tag className={cx("min-w-0 break-words", titleSizeClasses[size], titleToneClasses[tone])}>
      {children}
    </Tag>
  );
}

const descriptionClasses = {
  plain: "min-w-0 break-words text-caption text-ink-muted",
  card: "min-w-0 break-words text-caption whitespace-pre-line text-ink-muted",
  tile: "min-w-0 break-words text-caption text-ink-muted",
  row: "min-w-0 break-words text-caption text-ink-muted",
} as const;

const compactDescriptionClasses = "min-w-0 break-words text-micro text-ink-muted";

export type DescriptionProps = { children: ReactNode };

/** A line or two of detail under the title, such as who did something and when. In a card, line breaks in it are kept. */
export function Description({ children }: DescriptionProps) {
  const variant = useContext(VariantContext);
  const density = useContext(DensityContext);
  return <span className={density === "compact" ? compactDescriptionClasses : descriptionClasses[variant]}>{children}</span>;
}

export type ActionsProps = { children: ReactNode };

/** Buttons or a Menu at the end of a static row. Don't use inside a linked item or action button. */
export function Actions({ children }: ActionsProps) {
  return (
    <div data-item-part className="flex flex-wrap items-center gap-2">
      {children}
    </div>
  );
}
