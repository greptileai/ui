import { PanelHeader } from "@greptile/ui";

import { Button } from "@greptile/ui";

export function ChangesHeader({ onViewAll }: { onViewAll: () => void }) {
  return <PanelHeader title="Changes" actions={<Button onClick={onViewAll} size="sm" variant="ghost">View all</Button>} />;
}
