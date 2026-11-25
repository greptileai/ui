import { MentionPicker, type MentionOption } from "@greptile/ui";

export function Example({ insert }: { insert: (item: MentionOption) => void }) {
  return <MentionPicker items={[{ value: "file:checkout", label: "checkout.tsx", kind: "file" }]} onSelect={insert} />;
}
