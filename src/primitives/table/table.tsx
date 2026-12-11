import { CaretDownIcon, CaretUpDownIcon, CaretUpIcon, FunnelIcon } from "@phosphor-icons/react/ssr";
import { isValidElement, type ReactElement, type ReactNode } from "react";
import { cx } from "../../cx";
import { Button } from "../button/button";
import { Card } from "../card/card";
import { Empty as EmptyState } from "../empty/empty";
import * as Menu from "../menu/menu";
import { ScrollArea } from "../scroll-area/scroll-area";

const alignmentClasses = {
  start: "text-start",
  end: "text-end tabular-nums",
} as const;

/** A body cell's padding, and the row highlight it shows while an interactive row is hovered or holds focus. */
const bodyCellClasses =
  "px-2 py-2 wrap-break-word transition-colors ease-standard duration-standard group-focus-within/row:bg-surface-muted group-hover/row:bg-surface-muted/70 sm:px-4";

export type RootProps = {
  /** Names the table for screen readers, as its caption. */
  label: string;
  /**
   * A search Field over the rows, with an `aria-label`. It takes the free width of the bar above the table.
   * @default undefined
   */
  search?: ReactNode;
  /**
   * Filter controls, such as a Toggle for each on/off filter, next to the search. Screen readers hear them as one group.
   * @default undefined
   */
  filters?: ReactNode;
  /**
   * Actions on the whole table, such as icon-only Buttons with an `aria-label`, at the end of the bar.
   * @default undefined
   */
  actions?: ReactNode;
  children: ReactNode;
};

/**
 * A data table: records in rows and their fields in aligned columns, on a card, with optional sortable columns, a bar
 * for search, filters and table actions, and an empty state that says what to do next.
 *
 * Use when:
 * - comparing records that share the same fields, such as members, runs or invoices
 * - people scan, sort, search or filter a set of records, or act on one record at a time
 *
 * Don't use when:
 * - a list people scan or open one row at a time, such as notifications: use Item
 * - grouping content that does not need columns: use Card
 *
 * @kind layout
 */
export function Root({ label, search, filters, actions, children }: RootProps) {
  return (
    <Card>
      {(search || filters || actions) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-line px-2 py-2 sm:px-4">
          {search && <div className="min-w-0 grow basis-1/2">{search}</div>}
          {filters && (
            <fieldset aria-label={`${label} filters`} className="max-w-full min-w-0">
              <div className="flex flex-wrap items-center gap-1">{filters}</div>
            </fieldset>
          )}
          {actions && (
            <fieldset aria-label={`${label} actions`} className="ms-auto min-w-0">
              <div className="flex flex-wrap justify-end gap-1">{actions}</div>
            </fieldset>
          )}
        </div>
      )}
      <div className="overflow-hidden rounded-lg">
        <ScrollArea orientation="horizontal">
          <table className="table-hide-empty-head w-full border-collapse text-body">
            <caption className="sr-only">{label}</caption>
            {children}
          </table>
        </ScrollArea>
      </div>
    </Card>
  );
}

export type HeadProps = { children: ReactNode };

/** Holds the row of column headers, with a line under it. */
export function Head({ children }: HeadProps) {
  return <thead className="border-b border-line">{children}</thead>;
}

export type BodyProps = {
  children: ReactNode;
  /**
   * Hides placeholder rows from screen-reader table navigation while keeping column headers available.
   * @default undefined
   */
  "aria-hidden"?: boolean;
};

/** Holds the data rows. */
export function Body({ children, "aria-hidden": ariaHidden }: BodyProps) {
  return (
    <tbody aria-hidden={ariaHidden} className="text-caption">
      {children}
    </tbody>
  );
}

export type RowProps = {
  /**
   * Highlights the row on hover and while focus is inside it. Pass for clickable rows; leave off for read-only rows or
   * rows whose only controls are cell actions.
   * @default false
   */
  interactive?: boolean;
  children: ReactNode;
};

/** One row of headers or cells. In Body, an `interactive` row is highlighted while it's hovered or holds focus. */
export function Row({ interactive = false, children }: RowProps) {
  return <tr className={cx("h-10", interactive && "group/row")}>{children}</tr>;
}

export type ColumnHeaderProps = {
  children: ReactNode;
  /**
   * Lines the header up with its cells: `end` for amounts and counts.
   * @default "start"
   */
  align?: keyof typeof alignmentClasses;
  /**
   * Makes the column sortable: shows a sort icon button beside the header label that calls `onToggle`, and screen
   * readers hear the `direction`. The app sorts the rows and keeps the direction.
   * @default undefined
   */
  sort?: {
    /** The current order, on the column the rows are sorted by. Leave it out on the others. */
    direction?: "ascending" | "descending";
    /** Called when the sort icon button is pressed, to sort by this column or reverse the order. */
    onToggle: () => void;
  };
  /**
   * The current sort order when sorting is controlled inside `menu` instead of `sort`. Sets `aria-sort` and shows the
   * sort caret on the header.
   * @default undefined
   */
  sortDirection?: "ascending" | "descending";
  /**
   * Marks the column as actively filtered, showing a funnel icon on its header.
   * @default false
   */
  filtered?: boolean;
  /**
   * Menu items for ordering and filtering this column, rendered inside a Menu.Content anchored to the header.
   * @default undefined
   */
  menu?: ReactNode;
};

function extractText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractText).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) return extractText(node.props.children);
  return "";
}

/** A column's header. */
export function ColumnHeader({
  children,
  align = "start",
  sort,
  sortDirection,
  filtered = false,
  menu,
}: ColumnHeaderProps) {
  const direction = sortDirection ?? sort?.direction;
  const emphasized = Boolean(filtered || direction);
  const labelText = extractText(children).replace(/\s+/g, " ").trim();
  const label = (
    <span className={cx("wrap-normal", emphasized ? "font-medium text-ink" : "font-regular")}>{children}</span>
  );
  const sortIcon =
    direction === "ascending" ? (
      <CaretUpIcon aria-hidden weight="regular" className="size-3 shrink-0 text-ink" />
    ) : direction === "descending" ? (
      <CaretDownIcon aria-hidden weight="regular" className="size-3 shrink-0 text-ink" />
    ) : null;
  const filterIcon = filtered ? <FunnelIcon aria-hidden weight="regular" className="size-3 shrink-0 text-ink" /> : null;
  const menuTriggerSize = sortIcon && filterIcon ? "compact" : "icon";

  return (
    <th
      scope="col"
      aria-sort={direction}
      className={cx("px-2 py-2 text-caption font-regular text-ink-muted sm:px-4", alignmentClasses[align])}
    >
      {menu ? (
        <span className="inline-flex items-center gap-1">
          {label}
          <Menu.Root>
            <Menu.Trigger
              variant="ghost"
              size={menuTriggerSize}
              aria-label={labelText ? `Sort or filter ${labelText}` : "Sort or filter column"}
            >
              {sortIcon}
              {filterIcon ?? (!sortIcon && <CaretUpDownIcon aria-hidden weight="regular" className="size-3 shrink-0" />)}
            </Menu.Trigger>
            <Menu.Content align={align === "end" ? "end" : "start"}>{menu}</Menu.Content>
          </Menu.Root>
        </span>
      ) : sort ? (
        <span className="inline-flex items-center gap-1">
          {label}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label={labelText ? `Sort by ${labelText}` : "Sort column"}
            onClick={sort.onToggle}
          >
            {sortIcon ?? <CaretUpDownIcon aria-hidden weight="regular" className="size-3 shrink-0" />}
          </Button>
          {filterIcon}
        </span>
      ) : filterIcon ? (
        <span className="inline-flex items-center gap-1">
          {label}
          {filterIcon}
        </span>
      ) : (
        children
      )}
    </th>
  );
}

export type RowHeaderProps = { children: ReactNode };

/** The first cell of a data row, naming its record, such as a member or a project. */
export function RowHeader({ children }: RowHeaderProps) {
  return (
    <th scope="row" className={cx("text-start text-caption font-medium", bodyCellClasses)}>
      {children}
    </th>
  );
}

export type CellProps = {
  children: ReactNode;
  /**
   * Lines the value up with its header: `end` for amounts and counts.
   * @default "start"
   */
  align?: keyof typeof alignmentClasses;
  /**
   * How many columns the cell spans.
   * @default 1
   */
  colSpan?: number;
};

/** A data cell. A row's own actions go in a trailing cell, behind a Menu whose trigger names the record. */
export function Cell({ children, align = "start", colSpan = 1 }: CellProps) {
  return (
    <td colSpan={colSpan} className={cx(bodyCellClasses, alignmentClasses[align])}>
      {children}
    </td>
  );
}

export type EmptyProps = {
  /** The number of columns in the table, so the message spans them all. */
  colSpan: number;
  /** Says there's nothing here, such as "No members yet". */
  title: string;
  /** Says how to get started, or why nothing matches. */
  description: string;
  /** A Button for the next step, such as Invite member or Clear filters. */
  action: ReactElement;
};

/**
 * Takes the place of the rows when there are none: an Empty with a title, a description and the next step, across every
 * column. Render it as the only row inside Body to hide the column headers.
 */
export function Empty({ colSpan, title, description, action }: EmptyProps) {
  return (
    <tr data-table-empty>
      <td colSpan={colSpan} className="p-4">
        <EmptyState variant="plain" title={title} description={description} action={action} />
      </td>
    </tr>
  );
}
