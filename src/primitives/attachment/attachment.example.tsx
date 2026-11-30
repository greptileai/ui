import { Attachment } from "@greptile/ui";

export function Example({ retry }: { retry: () => void }) {
  return <Attachment state="failed" name="checkout-reference.png" description="The connection was interrupted." onRetry={retry} />;
}
