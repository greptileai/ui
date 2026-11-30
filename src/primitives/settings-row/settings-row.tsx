"use client";

import { Field as BaseField } from "@base-ui/react/field";
import type { ReactNode } from "react";

export type SettingsRowProps = {
  /** The setting's name, such as Task notifications. It labels the control in `action`, so that control needs no `aria-label`. */
  title: string;
  /**
   * A short line under the title: what the setting does, or a detail such as a member's email address. It describes the
   * control in `action`.
   * @default undefined
   */
  description?: string;
  /**
   * The control or value at the end of the row: a Switch, Select, Field.Input, Button, Badge or a short value. When the
   * title would get less than two-fifths of the row, the action moves below it.
   * @default undefined
   */
  action?: ReactNode;
};

/**
 * A settings entry with context on the left and a control or value on the right.
 *
 * Use when:
 * - a settings page that lists one setting per row, each with a switch, select, field, or button at the end
 * - a list of members, invitations, or keyboard shortcuts, each with a role, status, or key at the end
 *
 * Don't use when:
 * - a form whose values are saved together, or a control that shows a validation error: use Field
 *
 * @kind layout
 */
export function SettingsRow({ title, description, action }: SettingsRowProps) {
  return (
    <BaseField.Root className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2">
      <div className="min-w-0 grow basis-2/5">
        <BaseField.Label className="block text-body break-words text-ink">{title}</BaseField.Label>
        {description && <BaseField.Description className="mt-1 text-caption break-words text-ink-muted">{description}</BaseField.Description>}
      </div>
      {action && <div className="max-w-full">{action}</div>}
    </BaseField.Root>
  );
}
