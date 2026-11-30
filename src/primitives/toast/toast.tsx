"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import { CheckIcon, InfoIcon, XIcon } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { IconSlot } from "../alert/icon-slot";
import { Button } from "../button/button";

/** Three of Alert's tones. Lint reads a class map only in the file that declares it, so Toast keeps its own copy. */
const toneClasses = {
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  danger: "bg-danger-subtle text-danger",
} as const;

/** What a toast takes in `data`: a tone, or a status visual on a plain card. Not both. */
export type Data =
  | {
      /**
       * The message's color, which carries its meaning: `info` for work in progress, `success` for a finished action,
       * `danger` for a failure. Every tone is announced politely, `danger` included: leave `priority` at its default,
       * because Base UI hides a high-priority toast from screen readers while its buttons stay focusable. A failure that
       * must interrupt belongs in an Alert on the page instead.
       * @default "info"
       */
      tone?: keyof typeof toneClasses;
      visual?: never;
    }
  | {
      /**
       * A small picture of a status beside the text, on a plain card, such as Studio's StatusVisual for an agent's
       * status. Screen readers skip it, so the title and description must say the same thing in words.
       * @default undefined
       */
      visual: ReactNode;
      tone?: never;
    };

/**
 * Adds, updates and closes toasts from anywhere inside `Toast.Root`: `add({ title, data: { tone: "success" } })` returns
 * an id, and `update(id, …)` turns a progress toast into its result.
 */
export const useToast = () => BaseToast.useToastManager<Data>();

export type RootProps = Part<BaseToast.Provider.Props>;

/**
 * A short message that floats over the page and goes away by itself, reporting the progress or result of an action. Wrap the app in `Toast.Root` once, and add toasts with `Toast.useToast()`.
 *
 * Use when:
 * - confirming an action whose result isn't otherwise visible, such as Link copied or Pull request created
 * - reporting background work, then updating the same toast when the work finishes or fails
 * - a status with a small picture of it (`data.visual`), such as Studio's agent statuses: tests passed or a failed deploy
 *
 * Don't use when:
 * - the message should stay on the page until the condition behind it changes, such as a read-only project: use Alert
 * - an error about one form field's value: use Field
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 *
 * @kind feedback
 */
export function Root({ children, ...props }: RootProps) {
  return (
    <BaseToast.Provider {...strip(props)}>
      {children}
      <BaseToast.Portal>
        <BaseToast.Viewport className="fixed inset-x-4 bottom-4 z-10 ms-auto grid max-w-sm gap-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus">
          <Toasts />
        </BaseToast.Viewport>
      </BaseToast.Portal>
    </BaseToast.Provider>
  );
}

function Toasts() {
  const { toasts } = useToast();
  return toasts.map((toast) => {
    const visual = toast.data?.visual;
    const tone = toast.data?.tone ?? "info";
    return (
      <BaseToast.Root
        key={toast.id}
        toast={toast}
        className={cx(
          "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) rounded-lg p-3 text-body shadow-overlay outline-none transition ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-ending-style:scale-95 data-ending-style:opacity-0 data-limited:hidden data-starting-style:scale-95 data-starting-style:opacity-0 data-swiping:transition-none",
          visual ? "border border-line bg-surface text-ink" : toneClasses[tone],
        )}
      >
        <BaseToast.Content className={cx("flex gap-2", visual ? "items-center" : "items-start")}>
          {visual ? (
            // `contents` keeps the picture a flex item of the row; the span only hides it from screen readers.
            <span aria-hidden="true" className="contents">
              {visual}
            </span>
          ) : (
            <IconSlot>
              {tone === "success" ? <CheckIcon aria-hidden className="size-4" /> : <InfoIcon aria-hidden className="size-4" />}
            </IconSlot>
          )}
          <div className="grid min-w-0 flex-1 gap-1 wrap-break-word">
            <BaseToast.Title className={visual ? "font-medium" : undefined} />
            <BaseToast.Description className={cx("text-caption", !!visual && "text-ink-muted")} />
            {toast.actionProps && (
              <div className="flex pt-1">
                <BaseToast.Action render={<Button size="sm" />} />
              </div>
            )}
          </div>
          {/* A 20px row, the height of the first line, centers the 24px button on it. */}
          <span className="flex h-5 shrink-0 items-center">
            <BaseToast.Close aria-label="Dismiss notification" render={<Button variant="ghost" size="icon" />}>
              <XIcon aria-hidden className="size-4" />
            </BaseToast.Close>
          </span>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}
