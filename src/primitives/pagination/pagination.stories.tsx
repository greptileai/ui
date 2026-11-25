import type { Story } from "../../stories";
import { Pagination } from "./pagination";

import { useState } from "react";

function Example({ initial }: { initial: number }) {
  const [page, setPage] = useState(initial);
  return <Pagination label={`Example starting on page ${initial}`} page={page} pageCount={8} onPageChange={setPage} />;
}

function Examples() {
  return <div className="grid gap-4"><Example initial={1} /><Example initial={4} /><Example initial={8} /></div>;
}


export const Default: Story = { render: () => <Examples /> };
export const Studio: Story = {
  render: () => (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-field-preview="Light" className="grid content-start gap-4 rounded-lg p-4 scheme-light">
        <h2 className="text-caption text-field-muted">Light</h2>
        <Examples />
      </section>
      <section data-field-preview="Dark" className="grid content-start gap-4 rounded-lg p-4 scheme-dark">
        <h2 className="text-caption text-field-muted">Dark</h2>
        <Examples />
      </section>
    </div>
  ),
};
