import { AlertDialog as BaseAlertDialog } from "@base-ui/react/alert-dialog";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { Part, Styling } from "../../part";
import { Button, type ButtonLook } from "../button/button";

function Root(props: BaseAlertDialog.Root.Props) {
  return <BaseAlertDialog.Root {...props} />;
}

function Trigger({ variant, size, className, ...props }: Part<BaseAlertDialog.Trigger.Props> & ButtonLook) {
  return <BaseAlertDialog.Trigger {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

function Content({ className, ...props }: Part<BaseAlertDialog.Popup.Props>) {
  return (
    <BaseAlertDialog.Portal>
      <BaseAlertDialog.Backdrop className="fixed inset-0 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseAlertDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseAlertDialog.Popup
          {...props}
          className={cx(
            "flex w-full max-w-sm flex-col gap-3 rounded-lg border border-line bg-surface p-6 text-ink shadow-overlay outline-none transition data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            className,
          )}
        />
      </BaseAlertDialog.Viewport>
    </BaseAlertDialog.Portal>
  );
}

function Title({ className, ...props }: Part<BaseAlertDialog.Title.Props>) {
  return <BaseAlertDialog.Title {...props} className={cx("text-lg font-semibold text-ink", className)} />;
}

function Description({ className, ...props }: Part<BaseAlertDialog.Description.Props>) {
  return <BaseAlertDialog.Description {...props} className={cx("text-md text-ink-muted", className)} />;
}

function Footer({ children, className }: { children: ReactNode } & Styling) {
  return <div className={cx("flex justify-end gap-2 pt-3", className)}>{children}</div>;
}

/** Closes the alert. Give the confirming one `variant="danger"` and an `onClick` that runs the action. */
function Close({ variant, size, className, ...props }: Part<BaseAlertDialog.Close.Props> & ButtonLook) {
  return <BaseAlertDialog.Close {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

export const AlertDialog = Object.freeze({ Root, Trigger, Content, Title, Description, Footer, Close });
