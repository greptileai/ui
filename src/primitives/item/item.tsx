import type { ReactNode } from "react";
import { cx } from "../../cx";
import { Link } from "../../link";

const rowClasses = "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 rounded-sm px-2 py-1";
const linkClasses =
  "text-ink no-underline outline-none transition-colors ease-standard duration-standard hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

export type RootProps = {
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
 *
 * Don't use when:
 * - a label and description for a control, such as a setting's switch: use Field
 * - a status word on its own, such as Draft or Overdue: use Badge
 * - a message that explains something, such as why a save failed: use Alert
 *
 * @kind layout
 */
export function Root({ href, children }: RootProps) {
  if (href === undefined) return <div className={rowClasses}>{children}</div>;
  return (
    <Link href={href} className={cx(rowClasses, linkClasses)}>
      {children}
    </Link>
  );
}

export type MediaProps = { children: ReactNode };

/** What leads the row, before Content: an Avatar, an icon, or a status such as an unread dot. */
export function Media({ children }: MediaProps) {
  return <span className="inline-flex shrink-0 items-center gap-1">{children}</span>;
}

export type ContentProps = { children: ReactNode };

/** The title and description, stacked. It takes the room the actions leave. */
export function Content({ children }: ContentProps) {
  return <div className="flex min-w-0 grow basis-2/5 flex-col gap-1">{children}</div>;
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
  children: ReactNode;
};

export function Title({ level, size = "md", tone = "ink", children }: TitleProps) {
  const Tag = level === undefined ? "span" : headingTags[level];
  return <Tag className={cx("min-w-0 break-words", titleSizeClasses[size], titleToneClasses[tone])}>{children}</Tag>;
}

export type DescriptionProps = { children: ReactNode };

/** A line or two of detail under the title, such as who did something and when. */
export function Description({ children }: DescriptionProps) {
  return <span className="min-w-0 break-words text-caption text-ink-muted">{children}</span>;
}

export type ActionsProps = { children: ReactNode };

/** Buttons or a Menu at the end of the row. Don't use with `href`: a link can't hold other controls. */
export function Actions({ children }: ActionsProps) {
  return <div className="flex flex-wrap items-center gap-2">{children}</div>;
}
