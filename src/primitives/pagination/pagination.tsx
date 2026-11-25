"use client";

import { Button } from "@base-ui/react/button";

export type PaginationProps = {
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  label?: string;
};

const buttonClasses = "inline-flex min-h-control-compact items-center rounded-md px-2 hover:not-data-disabled:bg-pagination-action data-disabled:bg-pagination-action text-control-compact text-field-ink outline-none focus-visible:ring-1 focus-visible:ring-field-focus data-disabled:opacity-35";

/**
 * Previous and next controls for a paginated set of results. Pages start at one.
 *
 * Use when:
 * - displaying one page from a known number of pages
 * - keeping the current page visible while the user moves forward or back
 *
 * @kind layout
 */
export function Pagination({ page, pageCount, onPageChange, label = "Pagination" }: PaginationProps) {
  if (pageCount < 1) return null;

  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-2">
      <Button className={buttonClasses} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>Previous</Button>
      <span className="text-caption text-field-muted" aria-live="polite">{page} of {pageCount}</span>
      <Button className={buttonClasses} disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>Next</Button>
    </nav>
  );
}
