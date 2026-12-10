"use client";

import {
  Toast as BaseToast,
  type ToastManagerAddOptions,
  type ToastManagerUpdateOptions,
  type ToastObject,
} from "@base-ui/react/toast";
import { CheckIcon, InfoIcon, WarningCircleIcon, XIcon } from "@phosphor-icons/react/ssr";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { IconSlot } from "../alert/icon-slot";
import { Button } from "../button/button";

/** Icon color per tone; toasts sit on a neutral card so pop-ups stay quiet. */
const iconToneClasses = {
  neutral: "text-ink-muted",
  info: "text-info",
  success: "text-success",
  danger: "text-danger",
} as const;

/** What a toast takes in `data`: a tone, or a status visual on a plain card. Not both. */
export type Data =
  | {
      /**
       * The message's semantic tone, carried on its leading icon on a neutral card: `neutral` for routine confirmations,
       * `info` for work in progress, `success` for a finished action, `danger` for a failure. Every tone is announced
       * politely, `danger` included: leave `priority` at its default, because Base UI hides a high-priority toast from
       * screen readers while its buttons stay focusable. A failure that must interrupt belongs in an Alert on the page
       * instead.
       * @default "neutral"
       */
      tone?: keyof typeof iconToneClasses;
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
 * Base UI's options that would restyle or reposition a toast, or hide it from screen readers. They're `never` rather
 * than left out, so they fail when spread in from an object built elsewhere too.
 */
type Refused = { priority?: never; positionerProps?: never; type?: never };

/** The toast's one button: its label and what pressing it does. Button draws it, so every other attribute is refused. */
export type Action = { children: string; onClick: () => void } & {
  [K in Exclude<keyof ComponentPropsWithoutRef<"button">, "children" | "onClick">]?: never;
};

export type AddOptions = Omit<ToastManagerAddOptions<Data>, "actionProps" | keyof Refused> & Refused & { actionProps?: Action };
export type UpdateOptions = Omit<ToastManagerUpdateOptions<Data>, "actionProps" | keyof Refused> & Refused & {
  actionProps?: Action;
};

export type ToastManager = {
  toasts: ToastObject<Data>[];
  /** Shows a toast and returns its id. */
  add: (options: AddOptions) => string;
  /** Changes a toast, such as turning a progress toast into its result. */
  update: (id: string, options: UpdateOptions) => void;
  /** Closes one toast, or every toast without an id. */
  close: (id?: string) => void;
  /** Shows `loading` while the promise runs, then `success` or `error`. */
  promise: <Value>(
    promise: Promise<Value>,
    options: {
      loading: string | UpdateOptions;
      success: string | UpdateOptions | ((result: Value) => string | UpdateOptions);
      error: string | UpdateOptions | ((error: unknown) => string | UpdateOptions);
    },
  ) => Promise<Value>;
};

/**
 * Adds, updates and closes toasts from anywhere inside `Toast.Root`: `add({ title, data: { tone: "success" } })` returns
 * an id, and `update(id, …)` turns a progress toast into its result.
 */
export const useToast = (): ToastManager => BaseToast.useToastManager<Data>();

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
  const { toasts } = BaseToast.useToastManager<Data>();
  return toasts.map((toast) => {
    const visual = toast.data?.visual;
    const tone = toast.data?.tone ?? "neutral";
    const inlineAction = Boolean(toast.actionProps) && !toast.description;
    return (
      <BaseToast.Root
        key={toast.id}
        toast={toast}
        className={cx(
          "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y) rounded-lg border border-line bg-surface text-body text-ink shadow-overlay outline-none transition ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-ending-style:scale-95 data-ending-style:opacity-0 data-limited:hidden data-starting-style:scale-95 data-starting-style:opacity-0 data-swiping:transition-none",
          inlineAction ? "px-3 py-2" : "p-3",
        )}
      >
        <BaseToast.Content className={cx("flex gap-2", visual || inlineAction ? "items-center" : "items-start")}>
          {visual ? (
            // `contents` keeps the picture a flex item of the row; the span only hides it from screen readers.
            <span aria-hidden="true" className="contents">
              {visual}
            </span>
          ) : (
            <IconSlot>
              {tone === "success" ? (
                <CheckIcon aria-hidden className={cx("size-4", iconToneClasses[tone])} />
              ) : tone === "danger" ? (
                <WarningCircleIcon aria-hidden className={cx("size-4", iconToneClasses[tone])} />
              ) : (
                <InfoIcon aria-hidden className={cx("size-4", iconToneClasses[tone])} />
              )}
            </IconSlot>
          )}
          <div className="grid min-w-0 flex-1 gap-1 wrap-break-word">
            <BaseToast.Title className={cx("font-sans", visual ? "font-medium" : undefined)} />
            <BaseToast.Description className="text-caption text-ink-muted" />
            {toast.actionProps && !inlineAction && (
              <div className="flex pt-1">
                <BaseToast.Action render={<Button size="sm" />} />
              </div>
            )}
          </div>
          {toast.actionProps && inlineAction && (
            <span className="flex shrink-0 items-center">
              <BaseToast.Action render={<Button size="sm" />} />
            </span>
          )}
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
