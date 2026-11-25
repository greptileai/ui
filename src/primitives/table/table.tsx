import type { ReactNode } from "react";
import { cx } from "../../cx";

const alignmentClasses = {
  start: "text-start",
  end: "text-end tabular-nums",
} as const;

export type RootProps = {
  /** The table's accessible caption. */
  label: string;
  children: ReactNode;
};

/**
 * A native data table with quiet horizontal dividers and a subtle row highlight.
 *
 * Use when:
 * - comparing records with the same fields across aligned columns
 * - pairing row data with existing controls or status badges where needed
 *
 * @kind layout
 */
export function Root({ label, children }: RootProps) {
  return (
    <div className="min-w-0 overflow-x-auto">
      <table className="w-full border-collapse bg-table-surface text-body text-table-ink">
        <caption className="sr-only">{label}</caption>
        {children}
      </table>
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
  return <tbody className="table-body-rows divide-y divide-divider">{children}</tbody>;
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
};

/** A column's header. */
export function ColumnHeader({ children, align = "start" }: ColumnHeaderProps) {
  return (
    <th scope="col" className={cx("px-2 py-2 text-caption font-medium text-table-muted sm:px-3", alignmentClasses[align])}>
      {children}
    </th>
  );
}

export type RowHeaderProps = { children: ReactNode };

/** Names a record, such as a member or project. */
export function RowHeader({ children }: RowHeaderProps) {
  return <th scope="row" className="break-words px-2 py-2 text-start font-medium sm:px-3">{children}</th>;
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
  return <td colSpan={colSpan} className={cx("break-words px-2 py-2 sm:px-3", alignmentClasses[align])}>{children}</td>;
}
