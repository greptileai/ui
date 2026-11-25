"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

export type RootProps = BaseAlertDialog.Root.Props;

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
export function Root(props: RootProps) {
  return <BaseAlertDialog.Root {...strip(props)} />;
}

export type TriggerProps = Part<BaseAlertDialog.Trigger.Props, "onClick"> & ButtonLook;

export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseAlertDialog.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type ContentProps = Part<BaseAlertDialog.Popup.Props> & { portalContainer?: BaseAlertDialog.Portal.Props["container"] };

export function Content({ portalContainer, ...props }: ContentProps) {
  return (
    <BaseAlertDialog.Portal container={portalContainer}>
      <BaseAlertDialog.Backdrop className="fixed inset-0 bg-scrim motion-safe:transition-opacity motion-safe:ease-standard motion-safe:duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseAlertDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseAlertDialog.Popup
          {...strip(props)}
          className="feedback-copy-spacing feedback-panel flex max-h-full w-full max-w-sm flex-col gap-3 overflow-y-auto outline-none motion-safe:transition motion-safe:ease-standard motion-safe:duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"
        />
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

export type TitleProps = Part<BaseAlertDialog.Title.Props>;

export function Title(props: TitleProps) {
  return <BaseAlertDialog.Title {...strip(props)} data-feedback-title="" className="text-title font-medium text-field-ink" />;
}

export type DescriptionProps = Part<BaseAlertDialog.Description.Props>;

export function Description(props: DescriptionProps) {
  return <BaseAlertDialog.Description {...strip(props)} data-feedback-description="" className="text-description text-field-muted" />;
}

export type FooterProps = { children: ReactNode };

export function Footer({ children }: FooterProps) {
  return <div className="flex justify-end gap-2 pt-2">{children}</div>;
}

export type CloseProps = Part<BaseAlertDialog.Close.Props, "onClick"> & ButtonLook;

/** Closes the alert. Give the confirming one `variant="danger"` and an `onClick` that runs the action. */
export function Close({ variant, size, ...props }: CloseProps) {
  return <BaseAlertDialog.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
