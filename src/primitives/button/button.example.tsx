import type { ReactNode } from "react";
import { Button } from "@greptile/ui";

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
