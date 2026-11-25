import { ArtifactCard } from "@greptile/ui";

export function Example({ open }: { open: () => void }) {
  return <ArtifactCard kind="preview" title="Live checkout preview" description="Ready to explore" onOpen={open} />;
}
