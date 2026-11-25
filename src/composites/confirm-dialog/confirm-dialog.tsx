"use client";

import type { ReactNode } from "react";
import * as AlertDialog from "../../primitives/alert-dialog/alert-dialog";

/** The confirm button's look for each tone. */
const confirmVariants = { danger: "danger", default: "primary" } as const;

export type ConfirmDialogProps = Pick<Parameters<typeof AlertDialog.Root>[0], "open" | "defaultOpen" | "onOpenChange"> & {
  /** The question, such as `Delete "Website redesign"?` */
  title: ReactNode;
  /** One sentence on what happens, such as "It can't be undone." */
  description?: ReactNode;
  /** Names the action, such as "Delete project". Never "OK" or "Confirm". */
  confirmLabel: string;
  cancelLabel?: string;
  /** `danger` for a destructive action; `default` for an irreversible one that destroys nothing, such as publishing. */
  tone?: keyof typeof confirmVariants;
  /** Runs when the confirm button is clicked. The dialog then closes. */
  onConfirm: () => void;
  /** The label of a button that opens the dialog. Leave it out and control `open` to open it from elsewhere, such as a Menu item. */
  trigger?: string;
};

export function ConfirmDialog({
  title,
  description,
  confirmLabel,
  cancelLabel = "Cancel",
  tone = "danger",
  onConfirm,
  trigger,
  ...root
}: ConfirmDialogProps) {
  return (
    <AlertDialog.Root {...root}>
      {trigger && <AlertDialog.Trigger variant={tone === "danger" ? "danger" : undefined}>{trigger}</AlertDialog.Trigger>}
      <AlertDialog.Content>
        <AlertDialog.Title>{title}</AlertDialog.Title>
        {description && <AlertDialog.Description>{description}</AlertDialog.Description>}
        <AlertDialog.Footer>
          <AlertDialog.Close>{cancelLabel}</AlertDialog.Close>
          <AlertDialog.Close variant={confirmVariants[tone]} onClick={() => onConfirm()}>
            {confirmLabel}
          </AlertDialog.Close>
        </AlertDialog.Footer>
      </AlertDialog.Content>
    </AlertDialog.Root>
  );
}
