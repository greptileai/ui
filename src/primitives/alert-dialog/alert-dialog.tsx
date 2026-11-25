"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

/**
 * Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it.
 *
 * Use when:
 * - a confirmation that needs more than a question and a sentence, such as typing the workspace's name to confirm
 *
 * Don't use when:
 * - the standard prompt: a question, a sentence, and confirm and cancel buttons: use ConfirmDialog
 * - anything more than a confirm/cancel choice, such as a form: use Dialog
 *
 * @kind overlay
 */
export function Root(props: BaseAlertDialog.Root.Props) {
  return <BaseAlertDialog.Root {...strip(props)} />;
}

export function Trigger({ variant, size, ...props }: Part<BaseAlertDialog.Trigger.Props> & ButtonLook) {
  return <BaseAlertDialog.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export function Content(props: Part<BaseAlertDialog.Popup.Props>) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 bg-scrim transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseAlertDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseAlertDialog.Popup
          {...strip(props)}
          className="flex w-full max-w-sm flex-col gap-3 rounded-lg border border-line bg-surface p-6 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

export function Title(props: Part<BaseAlertDialog.Title.Props>) {
  return <BaseAlertDialog.Title {...strip(props)} className="text-title font-semibold text-ink" />;
}

export function Description(props: Part<BaseAlertDialog.Description.Props>) {
  return <BaseAlertDialog.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export function Footer({ children }: { children: ReactNode }) {
  return <div className="flex justify-end gap-2 pt-3">{children}</div>;
}

/** Closes the alert. Give the confirming one `variant="danger"` and an `onClick` that runs the action. */
export function Close({ variant, size, ...props }: Part<BaseAlertDialog.Close.Props> & ButtonLook) {
  return <BaseAlertDialog.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
