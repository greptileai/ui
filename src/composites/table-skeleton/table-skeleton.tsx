import { Skeleton } from "../../primitives/skeleton/skeleton";
import * as Table from "../../primitives/table/table";

const primarySkeletonClasses = {
  0: "w-2/5",
  1: "w-1/2",
  2: "w-1/3",
  3: "w-3/5",
  4: "w-2/5",
} as const;

const secondaryStartSkeletonClasses = {
  0: "w-16",
  1: "w-12",
  2: "w-16",
  3: "w-10",
  4: "w-12",
} as const;

const secondaryEndSkeletonClasses = {
  0: "ms-auto w-16",
  1: "ms-auto w-12",
  2: "ms-auto w-16",
  3: "ms-auto w-10",
  4: "ms-auto w-12",
} as const;

type SkeletonSlot = keyof typeof primarySkeletonClasses;

function skeletonSlot(index: number): SkeletonSlot {
  return (index % 5) as SkeletonSlot;
}

export type TableSkeletonColumn = string | { label: string; align?: Table.ColumnHeaderProps["align"] };

export type TableSkeletonProps = Pick<Table.RootProps, "label" | "search" | "filters" | "actions"> & {
  /** Column headers matching the loaded table, as labels or `{ label, align }` objects. */
  columns: readonly TableSkeletonColumn[];
  /**
   * Number of placeholder rows to render while data loads.
   * @default 5
   */
  rows?: number;
};

/**
 * A loading placeholder in the shape of a Table: keeps the column headers and reserves row height with varied skeleton
 * bars so the table card does not collapse until data arrives.
 *
 * Use when:
 * - reserving space for a Table while its rows are still loading
 *
 * Don't use when:
 * - reserving space for text, a list row or a card: use Skeleton
 * - rendering loaded records or an empty state: use Table
 *
 * @kind layout
 */
export function TableSkeleton({ label, search, filters, actions, columns, rows = 5 }: TableSkeletonProps) {
  const normalized = columns.map((column) =>
    typeof column === "string"
      ? { label: column, align: "start" as const }
      : { label: column.label, align: column.align ?? ("start" as const) },
  );

  return (
    <div aria-busy="true">
      <Table.Root label={label} search={search} filters={filters} actions={actions}>
        <Table.Head>
          <Table.Row>
            {normalized.map((column, index) => (
              <Table.ColumnHeader key={index} align={column.align}>
                {column.label || undefined}
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Head>
        <Table.Body aria-hidden>
          {Array.from({ length: rows }, (_, rowIndex) => {
            const primarySlot = skeletonSlot(rowIndex);
            return (
              <Table.Row key={rowIndex}>
                {normalized.map((column, colIndex) => {
                  if (colIndex === 0) {
                    return (
                      <Table.Cell key={colIndex} align={column.align}>
                        <div className={primarySkeletonClasses[primarySlot]}>
                          <Skeleton variant="line" />
                        </div>
                      </Table.Cell>
                    );
                  }
                  if (!column.label) {
                    return (
                      <Table.Cell key={colIndex} align={column.align}>
                        {null}
                      </Table.Cell>
                    );
                  }
                  const cellSlot = skeletonSlot(rowIndex + colIndex);
                  return (
                    <Table.Cell key={colIndex} align={column.align}>
                      <div
                        className={
                          column.align === "end"
                            ? secondaryEndSkeletonClasses[cellSlot]
                            : secondaryStartSkeletonClasses[cellSlot]
                        }
                      >
                        <Skeleton variant="line" />
                      </div>
                    </Table.Cell>
                  );
                })}
              </Table.Row>
            );
          })}
        </Table.Body>
      </Table.Root>
    </div>
  );
}
