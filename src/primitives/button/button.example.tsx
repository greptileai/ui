import type { ReactNode } from "react";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import { Button, Icon } from "@greptile/ui";

export function FormActions({ onCancel, onSave }: { onCancel: () => void; onSave: () => void }) {
  return (
    <div className="flex justify-end gap-2">
      <Button onClick={onCancel}>Cancel</Button>
      <Button variant="primary" onClick={onSave}>
        Save changes
      </Button>
    </div>
  );
}

export function ExportAction({ icon, exporting, onExport }: { icon: ReactNode; exporting: boolean; onExport: () => void }) {
  return (
    <Button leadingIcon={icon} loading={exporting} onClick={onExport}>
      Export
    </Button>
  );
}

export function SearchAction({ onSearch }: { onSearch: () => void }) {
  return (
    <Button size="icon-lg" variant="ghost-subtle" aria-label="Search" onClick={onSearch}>
      <Icon icon={MagnifyingGlassIcon} />
    </Button>
  );
}
