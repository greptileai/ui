import { Button, PanelHeader } from "@greptile/ui";

export function ChangesHeader({ onViewAll }: { onViewAll: () => void }) {
  return (
    <PanelHeader
      title="Changes"
      actions={
        <Button variant="ghost" size="compact" onClick={onViewAll}>
          View all
        </Button>
      }
    />
  );
}
