"use client";

import { Toast as BaseToast } from "@base-ui/react/toast";
import type { CSSProperties } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button } from "../button/button";

const toneClasses = {
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  danger: "bg-danger-subtle text-danger",
} as const;

const cellClasses = {
  neutral: "bg-line",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  accent: "bg-accent",
} as const;

type CellTone = keyof typeof cellClasses;

/** A small picture of an agent's status, drawn beside the toast's text. Screen readers skip it. */
export type StatusVisual =
  /** Up to 27 cells in a 9 by 3 grid, filled in order, such as context used against its limit. */
  | { kind: "pixels"; cells: readonly CellTone[] }
  /** Up to 6 dots on a line, one per stage, such as a deploy's steps. */
  | { kind: "steps"; steps: readonly CellTone[] }
  /** Up to 9 bars, each a value from 0 to 1, such as recent build times. */
  | { kind: "bars"; bars: readonly { value: number; tone?: CellTone }[] };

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
       * An agent's status as a small picture beside the text, on a plain card. The title and description must say the
       * same thing in words.
       * @default undefined
       */
      visual: StatusVisual;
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
 * - an agent's status with a small picture of it (`data.visual`), such as tests passed or a failed deploy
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
            <Visual visual={visual} />
          ) : (
            <span aria-hidden="true" className="flex h-5 w-4 shrink-0 items-center justify-center">
              {tone === "success" ? <CheckIcon /> : <InfoIcon />}
            </span>
          )}
          <div className="grid min-w-0 flex-1 gap-1 wrap-break-word">
            <BaseToast.Title className={visual ? "font-medium" : undefined} />
            <BaseToast.Description className={cx("text-caption", visual && "text-ink-muted")} />
            {toast.actionProps && (
              <div className="flex pt-1">
                <BaseToast.Action render={<Button size="sm" />} />
              </div>
            )}
          </div>
          {/* A 20px row, the height of the first line, centers the 24px button on it. */}
          <span className="flex h-5 shrink-0 items-center">
            <BaseToast.Close aria-label="Dismiss notification" render={<Button variant="ghost" size="icon" />}>
              <CloseIcon />
            </BaseToast.Close>
          </span>
        </BaseToast.Content>
      </BaseToast.Root>
    );
  });
}

function Visual({ visual }: { visual: StatusVisual }) {
  if (visual.kind === "pixels") {
    return (
      <span aria-hidden="true" className="grid w-16 shrink-0 grid-cols-9">
        {visual.cells.slice(0, 27).map((tone, index) => (
          // A 1px border in the card's color leaves a 2px gutter between cells, finer than the 4px spacing scale allows.
          <span key={index} className={cx("aspect-square border border-surface", cellClasses[tone])} />
        ))}
      </span>
    );
  }
  if (visual.kind === "steps") {
    return (
      <span aria-hidden="true" className="relative flex h-6 w-16 shrink-0 items-center justify-between gap-1">
        <span className="absolute inset-x-0 h-px bg-line" />
        {visual.steps.slice(0, 6).map((tone, index) => (
          <span key={index} className={cx("relative size-2 shrink-0 rounded-full", cellClasses[tone])} />
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden="true" className="flex h-6 w-16 shrink-0 items-end gap-1">
      {visual.bars.slice(0, 9).map(({ value, tone = "neutral" }, index) => (
        <span
          key={index}
          className={cx("h-(--toast-bar) flex-1", cellClasses[tone])}
          style={{ "--toast-bar": `${Number.isFinite(value) ? Math.max(0, Math.min(1, value)) * 100 : 0}%` } as CSSProperties}
        />
      ))}
    </span>
  );
}

function InfoIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25v3.5M8 5.25v.01" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 fill-none stroke-current"
      viewBox="0 0 16 16"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m3 8.5 3 3 7-7" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" className="size-4 fill-none stroke-current" viewBox="0 0 16 16" strokeWidth="1.5" strokeLinecap="round">
      <path d="m4.5 4.5 7 7m0-7-7 7" />
    </svg>
  );
}
