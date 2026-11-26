import { Pagination, type PaginationProps } from "@greptile/ui";

export function TaskPagination({ page, pageCount, onPageChange }: Pick<PaginationProps, "page" | "pageCount" | "onPageChange">) {
  return <Pagination label="Task pages" page={page} pageCount={pageCount} onPageChange={onPageChange} />;
}
