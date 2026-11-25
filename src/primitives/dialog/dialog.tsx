"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const widthClasses = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-xl" } as const;

export type RootProps = BaseDialog.Root.Props;

/**
 * A focused task in a centered window that blocks the page until it's done or dismissed.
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

export type TriggerProps = Part<BaseDialog.Trigger.Props> & ButtonLook;

export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseDialog.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type ContentProps = Part<BaseDialog.Popup.Props> & {
  /**
   * The window's maximum width: `sm` 384px, `md` 448px, `lg` 576px. It never gets wider than the screen.
   * @default "md"
   */
  size?: keyof typeof widthClasses;
  portalContainer?: BaseDialog.Portal.Props["container"];
};

export function Content({ size = "md", portalContainer, ...props }: ContentProps) {
  return (
    <BaseDialog.Portal container={portalContainer}>
      <BaseDialog.Backdrop className="fixed inset-0 bg-scrim motion-safe:transition-opacity motion-safe:ease-standard motion-safe:duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseDialog.Popup
          {...strip(props)}
          className={cx(
            "feedback-copy-spacing flex max-h-full w-full flex-col gap-3 overflow-y-auto feedback-panel outline-none motion-safe:transition motion-safe:ease-standard motion-safe:duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            widthClasses[size],
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export type HeaderProps = { children: ReactNode; icon?: ReactNode; media?: ReactNode };

/** Groups the title and description, with optional media below and a decorative icon beside the copy. */
export function Header({ children, icon, media }: HeaderProps) {
  return (
    <div className="grid min-w-0 gap-3">
      <div className="flex min-w-0 items-start gap-2">
        {icon && <span aria-hidden className="flex h-5 w-4 shrink-0 items-center justify-center">{icon}</span>}
        <div className="grid min-w-0 flex-1 gap-1">{children}</div>
      </div>
      {media && <div className="grid justify-items-center overflow-hidden rounded-lg">{media}</div>}
    </div>
  );
}

export type TitleProps = Part<BaseDialog.Title.Props>;

export function Title(props: TitleProps) {
  return <BaseDialog.Title {...strip(props)} data-feedback-title="" className="text-title font-medium text-field-ink" />;
}

export type DescriptionProps = Part<BaseDialog.Description.Props>;

export function Description(props: DescriptionProps) {
  return <BaseDialog.Description {...strip(props)} data-feedback-description="" className="text-description text-field-muted" />;
}

export type FooterProps = { children: ReactNode };

export function Footer({ children }: FooterProps) {
  return <div className="flex justify-end gap-2 pt-2">{children}</div>;
}

export type CloseProps = Part<BaseDialog.Close.Props> & ButtonLook;

export function Close({ variant, size, ...props }: CloseProps) {
  return <BaseDialog.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
