import { Switch } from "@greptile/ui";

type Settings = { emailNotifications: boolean };

/** A switch saves as soon as it flips; there's no Save button. */
export function EmailSetting({ settings, onSave }: { settings: Settings; onSave: (changes: Partial<Settings>) => void }) {
  return (
    <Switch
      label="Email notifications"
      checked={settings.emailNotifications}
      onCheckedChange={(on) => onSave({ emailNotifications: on })}
    />
  );
}
