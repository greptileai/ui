"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CaretDownIcon, CaretRightIcon, FolderIcon, FolderOpenIcon } from "@phosphor-icons/react/ssr";
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from "react";
import { cx } from "../../cx";
import { Link } from "../../link";
import * as Menu from "../menu/menu";
import { Skeleton } from "../skeleton/skeleton";

const DepthContext = createContext(0);

const rowClasses =
  "group/sidebar-row flex min-h-7 w-full min-w-0 items-center justify-start gap-1.5 rounded-md pe-2 py-1 text-start text-sidebar font-regular text-ink no-underline data-current:bg-surface-muted data-current:font-medium";
const interactiveRowClasses =
  "transition-colors ease-standard duration-standard outline-none hover:not-data-current:bg-surface-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus disabled:pointer-events-none disabled:opacity-50";
const rowIconClasses =
  "nav-leading-icon flex size-3.5 shrink-0 items-center justify-center text-ink-muted group-hover/sidebar-row:text-ink group-data-current/sidebar-row:text-ink";

export type RootProps = {
  /** The sidebar's header, actions, labels and lists, top to bottom. */
  children: ReactNode;
};

/**
 * The compact sidebar an app shows beside its main area: a header, primary actions such as New session, small section
 * labels such as Pinned or Recent, and one-line rows that link somewhere or run an action. Rows use `text-sidebar`
 * (12px by default), a 28px minimum height and 14px icon slots. At a 16px root, section labels scale from 11px up to
 * 13px and the product Switcher stays at 16px. Set `--ui-text-scale` on the root for Appearance without changing rem spacing.
 *
 * Use when:
 * - an app's sidebar, settings sidebar or the section list inside a settings dialog
 * - switching between an app's products, such as Code, Bots and Apps, at the top of its sidebar: Switcher
 * - a primary action at the top of a sidebar, such as New session or Create bot
 * - small section labels over groups of sidebar rows, such as Pinned, Recent or Shared, shown or hidden in place
 * - collapsible folders of rows, including nested folders and inline rename states: Folder, DisclosureRow, DisclosureContent
 * - one-line sidebar rows that truncate, with an optional muted detail after the name
 *
 * Don't use when:
 * - a sidebar link with details under its name, an unread count or row actions: use SidebarItem
 * - switching between views of the same page or item: use Tabs
 * - a list of actions that opens from a button: use Menu
 * - a row in a list on the page that people scan or open, such as a notification: use Item
 *
 * @kind layout
 */
export function Root({ children }: RootProps) {
  return <div className="flex min-h-0 min-w-0 flex-1 flex-col gap-2 text-sidebar">{children}</div>;
}

export type HeaderProps = {
  /** What the sidebar is: a Switcher for the app's products, a Back link, or plain text. Long titles truncate. */
  title: ReactNode;
  /**
   * Controls at the end of the header, such as `Button variant="ghost" size="icon"` with an `aria-label`.
   * @default undefined
   */
  actions?: ReactNode;
};

/**
 * The row at the top of a sidebar: a title in sidebar text and controls at the end. Its minimum height is 32px.
 */
export function Header({ title, actions }: HeaderProps) {
  return (
    <header className="flex min-h-8 shrink-0 items-center gap-1 ps-1 pe-2">
      <div className="-m-1 flex min-w-0 flex-1 items-center overflow-hidden p-1 text-sidebar font-medium whitespace-nowrap text-ink">
        {typeof title === "string" ? <span className="min-w-0 truncate">{title}</span> : title}
      </div>
      {actions == null || actions === false ? null : <div className="flex shrink-0 items-center gap-1">{actions}</div>}
    </header>
  );
}

export type SwitcherProps = {
  /** The name of the product people are in, such as Code, Bots or Apps. */
  label: string;
  /** The products to switch to: a `Menu.LinkItem` for each, or a `Menu.RadioGroup` of `Menu.RadioItem`s. */
  children: ReactNode;
  /**
   * Names the trigger for screen readers.
   * @default `${label}, switch product`
   */
  "aria-label"?: string;
};

/**
 * The product switcher at the top of a sidebar, as the Header's `title`: the current product's name in large text with
 * a caret, opening a menu of the other products that always opens below it.
 */
export function Switcher({ label, children, "aria-label": name }: SwitcherProps) {
  return (
    <Menu.Root modal={false}>
      <BaseMenu.Trigger
        aria-label={name ?? `${label}, switch product`}
        className="flex h-8 max-w-full min-w-0 items-center gap-1.5 rounded-md px-2 text-switcher font-medium text-ink outline-none transition-colors ease-standard duration-standard hover:not-data-popup-open:bg-surface-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-popup-open:bg-surface-muted"
      >
        <span className="min-w-0 truncate">{label}</span>
        <CaretDownIcon aria-hidden weight="bold" className="size-3 shrink-0 text-ink-muted" />
      </BaseMenu.Trigger>
      <Menu.Content side="bottom" flip={false}>
        {children}
      </Menu.Content>
    </Menu.Root>
  );
}

export type SectionLabelProps = {
  /** The section's name, such as Pinned or Recent. */
  children: ReactNode;
  /**
   * Whether the section is open. With `onExpandedChange`, the label becomes a button that shows and hides the section
   * in place, with a caret that points right when closed and down when open.
   * @default undefined
   */
  expanded?: boolean;
  /**
   * Called with the next open state when people press the label.
   * @default undefined
   */
  onExpandedChange?: (expanded: boolean) => void;
  /**
   * The `id` of the section the label shows and hides.
   * @default undefined
   */
  "aria-controls"?: string;
  /**
   * Controls at the end of the label, such as a New folder button.
   * @default undefined
   */
  actions?: ReactNode;
  /**
   * The label's weight: `medium` for sidebar sections, `regular` for a quieter label over rows of the same size, such
   * as a card's sections.
   * @default "medium"
   */
  weight?: "medium" | "regular";
};

/**
 * The small muted heading over a group of rows, such as Pinned, Recent or Shared. It renders an `h2`; with
 * `onExpandedChange` it's a button inside it that shows and hides the section.
 */
export function SectionLabel({
  children,
  expanded = false,
  onExpandedChange,
  "aria-controls": controls,
  actions,
  weight = "medium",
}: SectionLabelProps) {
  const labelClasses = cx(
    "flex min-h-6 min-w-0 flex-1 items-center gap-1 px-2 py-0.5 text-start text-section-label text-ink-subtle",
    weight === "regular" ? "font-regular" : "font-medium",
  );
  return (
    <div className="flex min-w-0 items-center">
      <h2 className="mb-0.5 grid min-w-0 flex-1">
        {onExpandedChange ? (
          <BaseButton
            aria-expanded={expanded}
            aria-controls={controls}
            onClick={() => onExpandedChange(!expanded)}
            className={cx(
              labelClasses,
              "group/sidebar-label rounded-md outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
            )}
          >
            <span className="truncate">{children}</span>
            <CaretRightIcon
              aria-hidden
              className={cx(
                "size-2.5 shrink-0 transition ease-standard duration-standard",
                expanded &&
                  "rotate-90 pointer-fine:opacity-0 pointer-fine:group-hover/sidebar-label:opacity-100 pointer-fine:group-focus-visible/sidebar-label:opacity-100",
              )}
            />
          </BaseButton>
        ) : (
          <span className={labelClasses}>
            <span className="truncate">{children}</span>
          </span>
        )}
      </h2>
      {actions == null || actions === false ? null : <div className="flex shrink-0 items-center gap-1 pe-1">{actions}</div>}
    </div>
  );
}

export type ListProps = {
  /** The rows. In a `ul`, wrap each in an `li`. */
  children: ReactNode;
  /**
   * The element: `nav` for links between pages, with an `aria-label`; `ul` for a plain list of rows.
   * @default "div"
   */
  as?: "div" | "nav" | "ul";
  /** Names a `nav` or `ul` for screen readers, such as Settings sections. A `div` takes no name. @default undefined */
  "aria-label"?: string;
  /**
   * Marks the list as still loading.
   * @default undefined
   */
  "aria-busy"?: boolean;
  /**
   * `row` lays the rows out in a line that scrolls sideways on phones and stacks them from the `sm` breakpoint, for a
   * section list beside a dialog's content.
   * @default "column"
   */
  mobileLayout?: "column" | "row";
};

/** A group of rows, 2px apart. */
export function List({ children, as: Element = "div", mobileLayout = "column", "aria-label": label, "aria-busy": busy }: ListProps) {
  return (
    <Element
      aria-label={label}
      aria-busy={busy}
      className={cx(
        "flex gap-0.5",
        mobileLayout === "row"
          ? "overflow-x-auto max-sm:*:w-auto max-sm:*:shrink-0 sm:flex-col sm:overflow-x-visible sm:overflow-y-auto"
          : "flex-col",
      )}
    >
      {children}
    </Element>
  );
}

type RowContent = {
  /** The row's name. Long names truncate to one line. */
  children: ReactNode;
  /**
   * An icon before the name in a 14px slot, such as a Phosphor icon at `size-3.5`, or an avatar at that size. It's
   * decorative, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * Muted text after the name, such as a bot's description or a setting's section. It takes the space the name
   * doesn't need and truncates first.
   * @default undefined
   */
  detail?: ReactNode;
  /**
   * A small status after the text, such as a count or a dot. Text only: it sits inside the row.
   * @default undefined
   */
  trailing?: ReactNode;
};

type RowTarget =
  | {
      /** Where the row links. It renders with the app's link component, registered with `LinkProvider`. */
      href: string;
      onClick?: never;
      "aria-expanded"?: never;
      "aria-controls"?: never;
      disabled?: never;
    }
  | {
      href?: never;
      /** What the row does when pressed. Without `href` or `onClick` the row is plain text, such as a row being renamed. */
      onClick: () => void;
      /** Whether a section the row shows and hides is open. @default undefined */
      "aria-expanded"?: boolean;
      /** The `id` of the section the row shows and hides. @default undefined */
      "aria-controls"?: string;
      /** Shows the row dimmed and ignores presses. @default false */
      disabled?: boolean;
    }
  | { href?: never; onClick?: never; "aria-expanded"?: never; "aria-controls"?: never; disabled?: never };

export type RowProps = RowContent &
  RowTarget & {
    /**
     * Marks the row as where people are: it's filled, and carries `aria-current` (`page` on a link).
     * @default false
     */
    current?: boolean;
    /** Names the row for screen readers when its text doesn't say enough. @default undefined */
    "aria-label"?: string;
  };

function RowInner({ children, icon, detail, trailing }: RowContent) {
  const hasDetail = detail != null && detail !== false;
  return (
    <>
      {icon == null || icon === false ? null : (
        <span aria-hidden="true" className={rowIconClasses}>
          {icon}
        </span>
      )}
      {hasDetail ? (
        <span className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="min-w-0 truncate">{children}</span>
          <span className="min-w-0 flex-1 basis-0 truncate text-ink-muted">{detail}</span>
        </span>
      ) : (
        <span className="min-w-0 flex-1 truncate">{children}</span>
      )}
      {trailing == null || trailing === false ? null : <span className="flex shrink-0 items-center">{trailing}</span>}
    </>
  );
}

/**
 * A one-line sidebar row: a link with `href`, a button with `onClick`, or plain text with neither. Its minimum height
 * is 28px. The current row is medium weight with a stronger fill than the hover state.
 */
export function Row({ children, icon, detail, trailing, current = false, ...target }: RowProps) {
  const content = (
    <RowInner icon={icon} detail={detail} trailing={trailing}>
      {children}
    </RowInner>
  );
  const marked = current ? "" : undefined;
  if (target.href != null) {
    return (
      <Link
        href={target.href}
        aria-label={target["aria-label"]}
        aria-current={current ? "page" : undefined}
        data-current={marked}
        className={cx(rowClasses, "sidebar-row", interactiveRowClasses)}
      >
        {content}
      </Link>
    );
  }
  if (target.onClick != null) {
    return (
      <BaseButton
        onClick={target.onClick}
        disabled={target.disabled}
        aria-label={target["aria-label"]}
        aria-expanded={target["aria-expanded"]}
        aria-controls={target["aria-controls"]}
        aria-current={current ? "true" : undefined}
        data-current={marked}
        className={cx(rowClasses, "sidebar-row", interactiveRowClasses)}
      >
        {content}
      </BaseButton>
    );
  }
  return (
    <div data-current={marked} className={cx(rowClasses, "sidebar-row")}>
      {content}
    </div>
  );
}

type DisclosureRowTarget =
  | {
      /** Called when people toggle the disclosure row. Omit for a plain row, such as an inline rename state. */
      onClick: () => void;
      /** The `id` of the panel the row shows and hides. @default undefined */
      "aria-controls"?: string;
      /** Shows the row dimmed and ignores presses. @default false */
      disabled?: boolean;
    }
  | { onClick?: never; "aria-controls"?: never; disabled?: never };

export type DisclosureRowProps = RowContent &
  DisclosureRowTarget & {
    /**
     * Whether the folder or disclosure section is open. Rotates the 10px caret 90 degrees (right to down) and sets
     * `aria-expanded` when interactive.
     * @default false
     */
    expanded?: boolean;
    /**
     * Marks the row as active: it's filled, and carries `aria-current="true"` when interactive.
     * @default false
     */
    current?: boolean;
    /** Names the row for screen readers when its text doesn't say enough. @default undefined */
    "aria-label"?: string;
  };

function DisclosureRowInner({
  children,
  icon,
  detail,
  trailing,
  expanded,
  hideCaret,
  plain,
}: RowContent & { expanded: boolean; hideCaret: boolean; plain: boolean }) {
  const hasDetail = detail != null && detail !== false;
  const labelClasses = plain && typeof children !== "string" ? "min-w-0 flex-1" : "min-w-0 flex-1 truncate";
  return (
    <>
      <CaretRightIcon
        aria-hidden
        className={cx(
          "size-2.5 shrink-0 text-ink-muted transition-transform ease-standard duration-standard",
          hideCaret && "invisible",
          !hideCaret && expanded && "rotate-90",
        )}
      />
      <span aria-hidden="true" className={rowIconClasses}>
        {icon == null || icon === false ? null : icon}
      </span>
      {hasDetail ? (
        <span className="flex min-w-0 flex-1 items-center gap-1.5">
          <span className="min-w-0 truncate">{children}</span>
          <span className="min-w-0 flex-1 basis-0 truncate text-ink-muted">{detail}</span>
        </span>
      ) : (
        <span className={labelClasses}>{children}</span>
      )}
      {trailing == null || trailing === false ? null : <span className="flex shrink-0 items-center">{trailing}</span>}
    </>
  );
}

/**
 * A collapsible disclosure row, such as a folder header: `[12px pill padding] caret (10px) [8px] icon (16px slot) [8px] label`.
 * Pass `onClick` for an interactive toggle button, or omit `onClick` for an inline rename/edit state (the caret stays
 * hidden while reserving its 10px slot so the icon and input stay aligned).
 */
export function DisclosureRow({ children, icon, detail, trailing, expanded = false, current = false, ...target }: DisclosureRowProps) {
  const marked = current ? "" : undefined;
  if (target.onClick != null) {
    return (
      <BaseButton
        onClick={target.onClick}
        disabled={target.disabled}
        aria-label={target["aria-label"]}
        aria-expanded={expanded}
        aria-controls={target["aria-controls"]}
        aria-current={current ? "true" : undefined}
        data-current={marked}
        className={cx(rowClasses, "sidebar-disclosure-row", interactiveRowClasses)}
      >
        <DisclosureRowInner icon={icon} detail={detail} trailing={trailing} expanded={expanded} hideCaret={false} plain={false}>
          {children}
        </DisclosureRowInner>
      </BaseButton>
    );
  }
  return (
    <div data-current={marked} className={cx(rowClasses, "sidebar-disclosure-row")}>
      <DisclosureRowInner icon={icon} detail={detail} trailing={trailing} expanded={expanded} hideCaret plain>
        {children}
      </DisclosureRowInner>
    </div>
  );
}

export type DisclosureContentProps = {
  /** Rows or nested folders inside the disclosure section. */
  children: ReactNode;
  /**
   * Optional `id` referenced by a DisclosureRow's `aria-controls`.
   * @default undefined
   */
  id?: string;
};

/**
 * Aligns child rows with their parent DisclosureRow's label and indents nested folders by one caret step.
 * Exposes `--sidebar-disclosure-inset` for app-specific child rows or guide lines.
 */
export function DisclosureContent({ children, id }: DisclosureContentProps) {
  const nextDepth = useContext(DepthContext) + 1;
  return (
    <DepthContext value={nextDepth}>
      <div
        id={id}
        className="sidebar-disclosure-content flex min-w-0 flex-col gap-0.5 pt-0.5 empty:hidden"
        style={{ "--sidebar-depth": nextDepth } as CSSProperties}
      >
        {children}
      </div>
    </DepthContext>
  );
}

export type FolderProps = {
  /** The folder's name, or an inline input such as `Field.Input` when `editing` is true. */
  label: ReactNode;
  /** Child rows or nested `Sidebar.Folder`s shown when the folder is open. @default undefined */
  children?: ReactNode;
  /**
   * Controlled open state.
   * @default undefined
   */
  open?: boolean;
  /**
   * Initial open state when uncontrolled.
   * @default false
   */
  defaultOpen?: boolean;
  /**
   * Called with the next open state when people toggle the folder.
   * @default undefined
   */
  onOpenChange?: (open: boolean) => void;
  /**
   * Custom icon for the 14px slot after the caret. Defaults to an open or closed folder icon.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * Muted text after the folder name.
   * @default undefined
   */
  detail?: ReactNode;
  /**
   * A small status after the text, such as an item count.
   * @default undefined
   */
  trailing?: ReactNode;
  /**
   * Shows the folder row in its non-interactive inline rename/edit state, keeping the leading slot aligned.
   * @default false
   */
  editing?: boolean;
  /**
   * Marks the folder row as active.
   * @default false
   */
  current?: boolean;
  /**
   * Shows the folder row dimmed and ignores presses.
   * @default false
   */
  disabled?: boolean;
  /** Names the folder trigger for screen readers when `label` doesn't say enough. @default undefined */
  "aria-label"?: string;
};

/**
 * A collapsible sidebar folder built on Base UI Collapsible: a disclosure row with a 10px caret, 14px folder icon and
 * label, and a panel whose child rows align with the folder label. Nest Folders for subfolders.
 */
export function Folder({
  label,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  icon,
  detail,
  trailing,
  editing = false,
  current = false,
  disabled = false,
  "aria-label": ariaLabel,
}: FolderProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const expanded = open ?? uncontrolledOpen;
  const resolvedIcon =
    icon ??
    (expanded ? (
      <FolderOpenIcon aria-hidden className="size-3.5" />
    ) : (
      <FolderIcon aria-hidden className="size-3.5" />
    ));
  const marked = current ? "" : undefined;

  return (
    <BaseCollapsible.Root
      open={expanded}
      onOpenChange={(next) => {
        if (open === undefined) setUncontrolledOpen(next);
        onOpenChange?.(next);
      }}
      disabled={disabled}
      className="flex min-w-0 flex-col"
    >
      {editing ? (
        <DisclosureRow icon={resolvedIcon} current={current}>
          {label}
        </DisclosureRow>
      ) : (
        <BaseCollapsible.Trigger
          aria-label={ariaLabel}
          aria-current={current ? "true" : undefined}
          data-current={marked}
          className={cx(rowClasses, "sidebar-disclosure-row", interactiveRowClasses)}
        >
          <DisclosureRowInner icon={resolvedIcon} detail={detail} trailing={trailing} expanded={expanded} hideCaret={false} plain={false}>
            {label}
          </DisclosureRowInner>
        </BaseCollapsible.Trigger>
      )}
      <BaseCollapsible.Panel className="min-w-0 transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0">
        <DisclosureContent>{children}</DisclosureContent>
      </BaseCollapsible.Panel>
    </BaseCollapsible.Root>
  );
}

export type ActionProps = {
  /** What the action does, such as New session or Create bot. */
  children: ReactNode;
  /** An icon before the label, such as a Phosphor icon at `size-3.5`. */
  icon: ReactNode;
} & (
  | {
      /** Where the action goes, such as the page that starts a new session. */
      href: string;
      onClick?: never;
    }
  | {
      href?: never;
      /** What the action does, such as opening a Create bot dialog. */
      onClick: () => void;
    }
);

/**
 * A primary sidebar action, such as New session or Create bot: an icon and a label on a row the same size as every
 * other row, so each new sidebar action matches the rest. Put it above the sidebar's lists.
 */
export function Action({ children, icon, ...target }: ActionProps) {
  return target.href != null ? (
    <Row href={target.href} icon={icon}>
      {children}
    </Row>
  ) : (
    <Row onClick={target.onClick} icon={icon}>
      {children}
    </Row>
  );
}

export type PendingRowProps = {
  /**
   * A placeholder for the row's icon: `circle` for an avatar, `square` for an app icon.
   * @default undefined
   */
  icon?: "circle" | "square";
};

/** A row's placeholder while its list loads, the same size as a Row. Put the rows in a List with `aria-busy`. */
export function PendingRow({ icon }: PendingRowProps) {
  return (
    <div aria-hidden="true" className={cx(rowClasses, "sidebar-row")}>
      {icon && (
        <span className="flex size-3.5 shrink-0 items-center justify-center">
          <span className={cx("size-full bg-surface-muted", icon === "circle" ? "rounded-full" : "rounded-sm")} />
        </span>
      )}
      <span className="w-16">
        <Skeleton variant="line" />
      </span>
    </div>
  );
}
