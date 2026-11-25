import { SettingsRow, Switch } from "@greptile/ui";

export function Example({ enabled, setEnabled }: { enabled: boolean; setEnabled: (checked: boolean) => void }) {
  return (
    <SettingsRow
      title="Task notifications"
      description="Get notified when your input is needed."
      action={<Switch label={null} aria-label="Task notifications" checked={enabled} onCheckedChange={setEnabled} />}
    />
  );
}
