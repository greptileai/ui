import type { ReactNode } from "react";
import { Alert, Button } from "@greptile/ui";

/** Shown after a save fails, so `live` announces it. The icon comes from the app's icon set. */
export function SaveFailed({ icon, onRetry }: { icon: ReactNode; onRetry: () => void }) {
  return (
    <Alert.Root tone="danger" icon={icon} live>
      <Alert.Title>Couldn't save changes</Alert.Title>
      <Alert.Description>Check your connection and try again. Your edits are still here.</Alert.Description>
      <Alert.Actions>
        <Button onClick={onRetry}>Try again</Button>
      </Alert.Actions>
    </Alert.Root>
  );
}
