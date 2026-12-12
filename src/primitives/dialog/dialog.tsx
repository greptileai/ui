"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { XIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const widthClasses = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-xl" } as const;
const closeLayoutClasses = "relative *:first:pe-8";
const closeButtonClasses = "absolute end-4 top-3";

export type RootProps = BaseDialog.Root.Props;

/**
 * A focused task in a centered window that blocks the page until it's done or dismissed. Content has a top-right Close button by default; set `showCloseButton={false}` when providing another way to dismiss it.
 *
 * Use when:
 * - creating or editing one record with a short form
 * - a choice that needs more than a sentence of explanation
 *
 * Don't use when:
 * - confirming a destructive or irreversible action: use ConfirmDialog
 * - showing an item's details while keeping the page in context: use Drawer
 *
 * @kind overlay
 */
export function Root(props: RootProps) {
  return <BaseDialog.Root {...strip(props)} />;
}

export type TriggerProps = Part<BaseDialog.Trigger.Props, "onClick"> & ButtonLook;

export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseDialog.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type ContentProps = Part<BaseDialog.Popup.Props> & {
  /**
   * The window's maximum width: `sm` 384px, `md` 448px, `lg` 576px. It never gets wider than the screen.
   * @default "md"
   */
  size?: keyof typeof widthClasses;
  /**
   * Shows the top-right Close button.
   * @default true
   */
  showCloseButton?: boolean;
};

export function Content({ size = "md", showCloseButton = true, children, ...props }: ContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 bg-scrim scrim-blur transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseDialog.Popup
          {...strip(props)}
          className={cx(
            "flex max-h-full w-full flex-col gap-3 overflow-y-auto rounded-xl border border-line bg-surface px-4 py-3 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            widthClasses[size],
            showCloseButton && closeLayoutClasses,
          )}
        >
          {children}
          {showCloseButton && (
            <span className={closeButtonClasses}>
              <BaseDialog.Close aria-label="Close" render={<Button variant="ghost" size="icon" />}>
                <XIcon aria-hidden className="size-4" />
              </BaseDialog.Close>
            </span>
          )}
        </BaseDialog.Popup>
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export type HeaderProps = { children: ReactNode };

/** Holds the Title and the Description under it, 4px apart. Put it first in Content. */
export function Header({ children }: HeaderProps) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

export type TitleProps = Part<BaseDialog.Title.Props>;

export function Title(props: TitleProps) {
  return <BaseDialog.Title {...strip(props)} className="text-title font-medium text-ink" />;
}

export type DescriptionProps = Part<BaseDialog.Description.Props>;

/** A sentence or two under the Title. Put both in a Header. */
export function Description(props: DescriptionProps) {
  return <BaseDialog.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export type FooterProps = { children: ReactNode };

export function Footer({ children }: FooterProps) {
  return <div className="flex justify-end gap-2 pt-2">{children}</div>;
}

export type CloseProps = Part<BaseDialog.Close.Props, "onClick"> & ButtonLook;

export function Close({ variant, size, ...props }: CloseProps) {
  return <BaseDialog.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
