import { ContextChip } from "@greptile/ui/studio";

export function Example({ remove }: { remove: () => void }) {
  return <ContextChip kind="file" label="checkout.tsx" onRemove={remove} />;
}
