import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { Part, Styling } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const widthClasses = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-lg" } as const;

function Root(props: BaseDialog.Root.Props) {
  return <BaseDialog.Root {...props} />;
}

function Trigger({ variant, size, className, ...props }: Part<BaseDialog.Trigger.Props> & ButtonLook) {
  return <BaseDialog.Trigger {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

function Content({ size = "md", className, ...props }: Part<BaseDialog.Popup.Props> & { size?: keyof typeof widthClasses }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDialog.Viewport className="fixed inset-0 flex items-center justify-center p-4">
        <BaseDialog.Popup
          {...props}
          className={cx(
            "flex max-h-full w-full flex-col gap-4 overflow-y-auto rounded-lg border border-line bg-surface p-6 text-ink shadow-overlay outline-none transition data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            widthClasses[size],
            className,
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  );
}

function Title({ className, ...props }: Part<BaseDialog.Title.Props>) {
  return <BaseDialog.Title {...props} className={cx("text-lg font-semibold text-ink", className)} />;
}

function Description({ className, ...props }: Part<BaseDialog.Description.Props>) {
  return <BaseDialog.Description {...props} className={cx("text-md text-ink-muted", className)} />;
}

function Footer({ children, className }: { children: ReactNode } & Styling) {
  return <div className={cx("flex justify-end gap-2 pt-2", className)}>{children}</div>;
}

function Close({ variant, size, className, ...props }: Part<BaseDialog.Close.Props> & ButtonLook) {
  return <BaseDialog.Close {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

export const Dialog = Object.freeze({ Root, Trigger, Content, Title, Description, Footer, Close });
