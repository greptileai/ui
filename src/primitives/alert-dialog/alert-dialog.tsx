"use client";

import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import { XIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const closeLayoutClasses = "relative *:nth-2:pe-8";
const closeButtonClasses = "absolute end-4 top-3";

export type RootProps = BaseAlertDialog.Root.Props;

/**
 * Asks the user to confirm or cancel an important action, usually destructive or irreversible, with content you assemble yourself. Clicking outside doesn't dismiss it.
 *
 * Use when:
 * - a confirmation that needs more than a question and a sentence, such as typing the workspace's name to confirm
 *
 * Don't use when:
 * - the standard prompt: a question, a sentence, a confirm action, and an X to dismiss: use ConfirmDialog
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

export type ContentProps = Part<BaseAlertDialog.Popup.Props> & {
  /**
   * Shows a top-right Close button instead of supplying a separate dismiss action.
   * @default false
   */
  showCloseButton?: boolean;
};

export function Content({ showCloseButton = false, children, ...props }: ContentProps) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 bg-scrim scrim-blur transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseAlertDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseAlertDialog.Popup
          {...strip(props)}
          className={cx(
            "flex max-h-full w-full max-w-sm flex-col gap-3 overflow-y-auto rounded-xl border border-line bg-surface px-4 py-3 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            showCloseButton && closeLayoutClasses,
          )}
        >
          {showCloseButton && (
            <span className={closeButtonClasses}>
              <BaseAlertDialog.Close aria-label="Close" render={<Button variant="ghost" size="icon" />}>
                <XIcon aria-hidden className="size-4" />
              </BaseAlertDialog.Close>
            </span>
          )}
          {children}
        </BaseAlertDialog.Popup>
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

export type HeaderProps = { children: ReactNode };

/** Holds the Title and the Description under it, 4px apart. Put it first in Content. */
export function Header({ children }: HeaderProps) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

export type TitleProps = Part<BaseAlertDialog.Title.Props>;

export function Title(props: TitleProps) {
  return <BaseAlertDialog.Title {...strip(props)} className="text-title font-medium text-ink" />;
}

export type DescriptionProps = Part<BaseAlertDialog.Description.Props>;

/** A sentence or two under the Title. Put both in a Header. */
export function Description(props: DescriptionProps) {
  return <BaseAlertDialog.Description {...strip(props)} className="text-body text-ink-muted" />;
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
