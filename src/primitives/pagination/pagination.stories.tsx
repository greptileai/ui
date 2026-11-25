import type { Story } from "../../stories";
import { Pagination } from "./pagination";

import { useState } from "react";

function Example({ initial, scope }: { initial: number; scope: string }) {
  const [page, setPage] = useState(initial);
  return <Pagination label={`Example starting on page ${initial}${scope}`} page={page} pageCount={8} onPageChange={setPage} />;
}

function Examples({ scope = "" }: { scope?: string }) {
  return <div className="grid gap-4"><Example initial={1} scope={scope} /><Example initial={4} scope={scope} /><Example initial={8} scope={scope} /></div>;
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
        <Examples scope=" in dark mode" />
      </section>
    </div>
  ),
};
