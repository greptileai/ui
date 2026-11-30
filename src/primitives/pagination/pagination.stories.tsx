import { useState } from "react";
import type { Story } from "../../stories";
import { Pagination } from "./pagination";

function Example({ initial }: { initial: number }) {
  const [page, setPage] = useState(initial);
  return <Pagination label={`Example starting on page ${initial}`} page={page} pageCount={8} onPageChange={setPage} />;
}

/** The first page, a middle one and the last: Previous and Next are disabled at the ends. */
export const Default: Story = {
  render: () => (
    <div className="grid gap-4">
      <Example initial={1} />
      <Example initial={4} />
      <Example initial={8} />
    </div>
  ),
};
