"use client";

import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const widthClasses = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-xl" } as const;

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
export function Root(props: BaseDialog.Root.Props) {
  return <BaseDialog.Root {...strip(props)} />;
}

export function Trigger({ variant, size, ...props }: Part<BaseDialog.Trigger.Props> & ButtonLook) {
  return <BaseDialog.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export function Content({ size = "md", ...props }: Part<BaseDialog.Popup.Props> & { size?: keyof typeof widthClasses }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 bg-scrim transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseDialog.Popup
          {...strip(props)}
          className={cx(
            "flex max-h-full w-full flex-col gap-4 overflow-y-auto rounded-lg border border-line bg-surface p-6 text-ink shadow-overlay outline-none transition ease-standard duration-standard data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            widthClasses[size],
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

export function Title(props: Part<BaseDialog.Title.Props>) {
  return <BaseDialog.Title {...strip(props)} className="text-title font-semibold text-ink" />;
}

export function Description(props: Part<BaseDialog.Description.Props>) {
  return <BaseDialog.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export function Footer({ children }: { children: ReactNode }) {
  return <div className="flex justify-end gap-2 pt-2">{children}</div>;
}

export function Close({ variant, size, ...props }: Part<BaseDialog.Close.Props> & ButtonLook) {
  return <BaseDialog.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
