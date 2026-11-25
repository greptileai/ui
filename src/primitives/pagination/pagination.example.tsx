import { Pagination } from "@greptile/ui";

export function TaskPagination({ page, pageCount, onPageChange }: Parameters<typeof Pagination>[0]) {
  return <Pagination page={page} pageCount={pageCount} onPageChange={onPageChange} label="Task pages" />;
}
