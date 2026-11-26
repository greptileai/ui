import type { ReactNode } from "react";
import { Skeleton } from "@greptile/ui";

export function TaskDetails({ loading, children }: { loading: boolean; children: ReactNode }) {
  return (
    <section aria-label="Task details" aria-busy={loading}>
      {loading ? <Skeleton variant="card" /> : children}
    </section>
  );
}
