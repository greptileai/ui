import { Skeleton } from "@greptile/ui";

export function LoadingTask() {
  return (
    <section aria-label="Task details" aria-busy="true">
      <Skeleton variant="card" />
    </section>
  );
}
