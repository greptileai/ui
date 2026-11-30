"use client";

import { Button } from "../button/button";

export type PaginationProps = {
  /** The page shown now, from 1 to `pageCount`. */
  page: number;
  /** How many pages there are. Below 1, nothing renders. */
  pageCount: number;
  /** Runs with the page to show next when Previous or Next is pressed. Load that page, then pass it back as `page`. */
  onPageChange: (page: number) => void;
  /**
   * Names the navigation landmark for screen readers, such as "Task pages". Give each pager on a page its own.
   * @default "Pagination"
   */
  label?: string;
};

/**
 * Previous and Next buttons around the current page's count, such as "4 of 8", for moving through a long list one page
 * at a time. Pages start at one. The buttons call `onPageChange`; they aren't links, so the app loads the page.
 *
 * Use when:
 * - a list or table splits its results into a known number of pages
 *
 * Don't use when:
 * - switching between views of the same content: use Tabs
 *
 * @kind layout
 */
export function Pagination({ page, pageCount, onPageChange, label = "Pagination" }: PaginationProps) {
  if (pageCount < 1) return null;

  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-2">
      <Button variant="ghost" size="compact" disabled={page <= 1} focusableWhenDisabled onClick={() => onPageChange(page - 1)}>
        Previous
      </Button>
      <span aria-live="polite" className="text-caption text-ink-muted">
        {page} of {pageCount}
      </span>
      <Button
        variant="ghost"
        size="compact"
        disabled={page >= pageCount}
        focusableWhenDisabled
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
