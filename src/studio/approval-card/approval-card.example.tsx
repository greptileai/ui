import { ApprovalCard } from "@greptile/ui/studio";

export function Example({ approve, reject }: { approve: () => void; reject: () => void }) {
  return <ApprovalCard state="pending" title="Publish these changes?" description="Review the pull request first." onApprove={approve} onReject={reject} />;
}
