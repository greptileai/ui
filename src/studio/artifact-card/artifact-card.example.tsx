import { ArtifactCard } from "@greptile/ui/studio";

export function Example({ screenshot, open }: { screenshot: string; open: () => void }) {
  return (
    <ArtifactCard
      kind="preview"
      title="Checkout preview"
      description="Staging"
      media={<img src={screenshot} alt="Checkout page with payment options and an order summary" />}
      onOpen={open}
    />
  );
}
