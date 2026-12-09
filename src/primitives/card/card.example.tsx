import { Card } from "@greptile/ui";

export function ReviewSummary() {
  return (
    <Card>
      <div className="flex flex-col gap-1 p-4">
        <h2 className="text-body font-medium">Review summary</h2>
        <p className="text-caption text-ink-muted">3 files changed across 2 commits.</p>
      </div>
    </Card>
  );
}
