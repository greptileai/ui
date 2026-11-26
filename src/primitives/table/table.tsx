import type { ReactElement, ReactNode } from "react";
import { cx } from "../../cx";
import { Button } from "../button/button";

const alignmentClasses = {
  start: "text-start",
  end: "text-end tabular-nums",
} as const;

export type RootProps = {
  /** The table's accessible caption. */
  label: string;
  /** A labelled search field that filters the rows. */
  search?: ReactNode;
  /** Filter controls, such as chips, rendered alongside search. */
  filters?: ReactNode;
  /** Icon-only Buttons with accessible names for table-level actions. */
  actions?: ReactNode;
  children: ReactNode;
};

/**
 * A native data table with a quiet card surface and a subtle row highlight.
 *
 * Use when:
 * - comparing records with the same fields across aligned columns
 * - letting users change the order with sortable column headers
 * - placing search and filter chips above the table
 * - showing optional table actions above the column headers
 * - putting a row's own actions in a trailing cell
 * - pairing row data with existing controls or status badges where needed
 * - showing what the user can do next when there are no records: use Table.Empty inside Table.Body
 *
 * @kind layout
 */
export function Root({ label, search, filters, actions, children }: RootProps) {
  return (
    <div className="min-w-0 rounded-lg border border-surface-outline bg-surface-panel surface-raised">
      {(search || filters || actions) && (
        <div className="flex flex-wrap items-center gap-2 border-b border-divider px-2 py-2 sm:px-4">
          {search && <div className="min-w-0 basis-1/2 grow">{search}</div>}
          {filters && (
            <fieldset aria-label={`${label} filters`} className="min-w-0 max-w-full">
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
      <div className="overflow-x-auto rounded-lg">
        <table className="w-full border-collapse text-body text-surface-content">
          <caption className="sr-only">{label}</caption>
          {children}
        </table>
      </div>
    </div>
  );
}

export type HeadProps = { children: ReactNode };

/** Holds the column headers and separates them from the data. */
export function Head({ children }: HeadProps) {
  return <thead className="border-b border-divider">{children}</thead>;
}

export type BodyProps = { children: ReactNode };

/** Holds the data rows. */
export function Body({ children }: BodyProps) {
  return <tbody className="table-body-rows">{children}</tbody>;
}

export type RowProps = { children: ReactNode };

/** Holds the headers or cells for one row. */
export function Row({ children }: RowProps) {
  return <tr className="h-10">{children}</tr>;
}

export type ColumnHeaderProps = {
  children: ReactNode;
  /** Align this header with its cells. @default "start" */
  align?: keyof typeof alignmentClasses;
  /** Enable sorting for this column. The caller owns data order and the active direction. */
  sort?: {
    /** Omit until this is the active sort column. */
    direction?: "ascending" | "descending";
    /** Request a sort change for this column. */
    onToggle: () => void;
  };
};

/** A column's header. */
export function ColumnHeader({ children, align = "start", sort }: ColumnHeaderProps) {
  return (
    <th
      scope="col"
      aria-sort={sort?.direction}
      className={cx(
        "text-caption font-medium text-surface-content-muted",
        sort ? "py-1 sm:px-2" : "px-2 py-2 sm:px-4",
        alignmentClasses[align],
      )}
    >
      {sort ? (
        <Button type="button" variant="ghost" size="sm" onClick={sort.onToggle}>
          <span className="wrap-normal">{children}</span>
          <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" stroke="currentColor" className="size-3 shrink-0">
            {sort.direction !== "descending" && <path d="m4 7 4-4 4 4" />}
            {sort.direction !== "ascending" && <path d="m4 9 4 4 4-4" />}
          </svg>
        </Button>
      ) : children}
    </th>
  );
}

export type RowHeaderProps = { children: ReactNode };

/** Names a record, such as a member or project. */
export function RowHeader({ children }: RowHeaderProps) {
  return <th scope="row" className="break-words px-2 py-2 text-start font-medium sm:px-4">{children}</th>;
}

export type CellProps = {
  children: ReactNode;
  /** Align amounts and counts at the end of the column. @default "start" */
  align?: keyof typeof alignmentClasses;
  /** The number of columns this cell covers. @default 1 */
  colSpan?: number;
};

/** A regular data cell. */
export function Cell({ children, align = "start", colSpan = 1 }: CellProps) {
  return <td colSpan={colSpan} className={cx("break-words px-2 py-2 sm:px-4", alignmentClasses[align])}>{children}</td>;
}

export type EmptyProps = {
  /** The number of columns in the table. */
  colSpan: number;
  /** A short label for the empty state. */
  title: string;
  /** Explain how the user can get started. */
  description: string;
  /** A shared Button that takes the user to the next step. */
  action: ReactElement;
};

/** An empty data row with an explanation and a next action. Render inside Body. */
export function Empty({ colSpan, title, description, action }: EmptyProps) {
  return (
    <tr data-table-empty="">
      <td colSpan={colSpan} aria-label={title} className="p-4">
        <div className="flex items-center gap-3">
          <div className="grid min-w-0 flex-1 gap-1">
            <p className="break-words font-medium">{title}</p>
            <p className="break-words text-surface-content-muted">{description}</p>
          </div>
          <div className="max-w-1/2 shrink-0">{action}</div>
        </div>
      </td>
    </tr>
  );
}
