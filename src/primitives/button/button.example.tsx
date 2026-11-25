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

export function CreateTaskAction({ icon, onCreate }: { icon: ReactNode; onCreate: () => void }) {
  return (
    <Button size="compact" variant="greptile-green" leadingIcon={icon} onClick={onCreate}>
      Create task
    </Button>
  );
}
