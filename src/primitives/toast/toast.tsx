"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { CheckIcon, InfoIcon, XIcon } from "@phosphor-icons/react";
import { cx } from "../../cx";
import { strip } from "../../part";

import { StatusVisual, type ToastStatusVisual } from "./status-visual";

export type { ToastStatusVisual } from "./status-visual";

type ToastData = {
  tone?: "info" | "success" | "danger";
  visual?: ToastStatusVisual;
};

export function useToast() {
  return BaseToast.useToastManager<ToastData>();
}

/**
 * A small, transient notification that reports the progress or result of an action.
 *
 * Use when:
 * - confirming an action, such as saving or creating a pull request
 * - announcing background progress and updating the same toast when work finishes
 * - showing an agent status with a compact visualization and a readable title and description
 * Don't use when:
 * - the message should stay with the page content until the condition changes: use Alert
 *
 * @kind feedback
 */
export function Root(props: BaseToast.Provider.Props & { portalContainer?: BaseToast.Portal.Props["container"] }) {
  const { children, portalContainer, ...providerProps } = props;
  return (
    <BaseToast.Provider {...strip(providerProps)}>
      {children}
      <BaseToast.Portal container={portalContainer}>
        <BaseToast.Viewport className="fixed inset-x-4 bottom-4 z-10 ms-auto grid max-w-sm gap-2 outline-none">
          <Notifications />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function Notifications() {
  const { toasts } = useToast();
  return toasts.map(toast => {
    const visual = toast.data?.visual;
    return (
      <BaseToast.Root
        key={toast.id}
        toast={toast}
        data-feedback-tone={toast.data?.tone ?? "info"}
        className={cx(
          "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) rounded-feedback-message p-3 outline-none motion-safe:transition motion-safe:ease-standard motion-safe:duration-standard data-ending-style:opacity-0 data-limited:hidden data-starting-style:opacity-0 data-swiping:transition-none",
          visual ? "bg-field-surface text-field-ink surface-raised" : "feedback-tone text-field-value",
        )}
      >
        <BaseToast.Content className={cx("flex gap-2", visual ? "items-center" : "items-start")}>
          {visual ? <StatusVisual visual={visual} /> : (
            <span aria-hidden className="flex h-5 w-4 shrink-0 items-center justify-center">
              {toast.data?.tone === "success" ? <CheckIcon className="size-4" /> : <InfoIcon className="size-4" />}
            </span>
          )}
          <div className="grid min-w-0 flex-1 gap-1 break-words">
            <BaseToast.Title className={visual ? "text-body font-medium" : undefined} />
            {toast.description && <BaseToast.Description className={visual ? "text-caption text-field-muted" : "text-field-message"} />}
            {toast.actionProps && <BaseToast.Action className="w-fit rounded-sm text-field-message underline focus-visible:ring-1 focus-visible:ring-field-focus" />}
          </div>
          <BaseToast.Close aria-label="Dismiss notification" className="flex size-5 shrink-0 items-center justify-center rounded-sm outline-none focus-visible:ring-1 focus-visible:ring-field-focus">
            <XIcon aria-hidden className="size-3" />
          </BaseToast.Close>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}
