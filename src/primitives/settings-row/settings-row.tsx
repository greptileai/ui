import type { ReactNode } from "react";

export type SettingsRowProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

/**
 * A settings entry with context on the left and a control or value on the right.
 *
 * Use when:
 * - pairing a setting's title and description with a switch, field, select, or action
 * - presenting members, invitations, and keyboard shortcuts in a consistent settings layout
 *
 * @kind layout
 */
export function SettingsRow({ title, description, action }: SettingsRowProps) {
  return (
    <div className="flex min-w-0 items-center gap-3 py-2">
      <div className="min-w-0 flex-1">
        <p className="break-words text-body text-field-ink">{title}</p>
        {description && <p className="mt-1 break-words text-caption text-field-muted">{description}</p>}
      </div>
      {action && <div className="min-w-0 max-w-1/2 shrink-0">{action}</div>}
    </div>
  );
}
