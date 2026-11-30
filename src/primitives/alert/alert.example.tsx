import { InfoIcon } from "@phosphor-icons/react/ssr";
import { Alert, Button } from "@greptile/ui";

/** Shown after a save fails, so `live` announces it. */
export function SaveFailed({ onRetry }: { onRetry: () => void }) {
  return (
    <Alert.Root tone="danger" icon={<InfoIcon aria-hidden className="size-4" />} live>
      <Alert.Title>Couldn't save changes</Alert.Title>
      <Alert.Description>Check your connection and try again. Your edits are still here.</Alert.Description>
      <Alert.Actions>
        <Button onClick={onRetry}>Try again</Button>
      </Alert.Actions>
    </Alert.Root>
  );
}
