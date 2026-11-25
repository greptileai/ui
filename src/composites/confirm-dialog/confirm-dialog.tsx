"use client";

import type { ReactNode } from "react";
import * as AlertDialog from "../../primitives/alert-dialog/alert-dialog";

const confirmVariants = { danger: "danger", default: "primary" } as const;

export type ConfirmDialogProps = Pick<AlertDialog.RootProps, "open" | "defaultOpen" | "onOpenChange"> & {
  /** The question, such as `Delete "Website redesign"?` */
  title: ReactNode;
  /** One sentence on what happens, such as "It can't be undone." */
  description?: ReactNode;
  /** Names the action, such as "Delete project". Never "OK" or "Confirm". */
  confirmLabel: string;
  /** @default "Cancel" */
  cancelLabel?: string;
  /**
   * `danger` for a destructive action; `default` for an irreversible one that destroys nothing, such as publishing.
   * @default "danger"
   */
  tone?: keyof typeof confirmVariants;
  /** Runs when the confirm button is clicked. The dialog then closes. */
  onConfirm: () => void;
  /** The label of a button that opens the dialog. Leave it out and control `open` to open it from elsewhere, such as a Menu item. */
  trigger?: string;
  portalContainer?: Parameters<typeof AlertDialog.Content>[0]["portalContainer"];
};

/**
 * The standard prompt before a destructive or irreversible action: a question, an optional sentence, and confirm and cancel buttons. Clicking outside doesn't dismiss it.
 *
 * Use when:
 * - deleting, discarding, or revoking something
 * - leaving a page with unsaved changes
 * - an irreversible step that destroys nothing, such as publishing: use `tone="default"`
 * - confirming an action picked from a Menu: control `open` and set it from the item's `onClick`
 *
 * Don't use when:
 * - the prompt needs custom content, such as typing the project's name to confirm: use AlertDialog
 * - anything beyond confirm or cancel, such as a form: use Dialog
 *
 * @kind overlay
 */
export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "danger",
  onConfirm,
  trigger,
  portalContainer,
  ...root
}: ConfirmDialogProps) {
  return (
    <AlertDialog.Root {...root}>
      {trigger && <AlertDialog.Trigger variant={tone === "danger" ? "danger" : undefined}>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Content portalContainer={portalContainer}>
        <AlertDialog.Title>{title}</AlertDialog.Title>
        {description && <AlertDialog.Description>{description}</AlertDialog.Description>}
        <AlertDialog.Footer>
          <AlertDialog.Close size="sm">{cancelLabel}</AlertDialog.Close>
          <AlertDialog.Close size="sm" variant={confirmVariants[tone]} onClick={() => onConfirm()}>
            {confirmLabel}
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
