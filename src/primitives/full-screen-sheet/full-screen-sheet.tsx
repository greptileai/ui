"use client";

import { useId, type ReactNode } from "react";
import { cx } from "../../cx";
import { SheetWireframe } from "./sheet-wireframe";

export type Tone = "sign-in" | "onboarding" | "closing" | "success" | "error" | "waiting" | "not-found" | "panel-error";

export type BackdropProps = {
  /** Palette and motion of the decorative artwork. @default "sign-in" */
  tone?: Tone;
  /** Alternate palette for application startup errors. @default undefined */
  palette?: "startup";
  /** Whether to omit the wireframe on a screen with its own illustration. @default false */
  hideWireframe?: boolean;
};

/** Decorative background for full-screen layouts with their own content positioning. The parent isolates the artwork. */
export function Backdrop({ tone = "sign-in", palette, hideWireframe = false }: BackdropProps) {
  const wireframe = tone === "sign-in" || tone === "success" || tone === "waiting" || tone === "not-found";
  return (
    <div
      aria-hidden
      data-screen-sheet-backdrop={tone}
      data-screen-sheet-palette={palette}
      className={cx("pointer-events-none absolute inset-0 -z-1 overflow-hidden", tone === "panel-error" && "opacity-25")}
    >
      <div data-screen-sheet-glow="start" />
      <div data-screen-sheet-glow="top" />
      <div data-screen-sheet-glow="end" />
      {wireframe && !hideWireframe && <SheetWireframe tone={tone} />}
    </div>
  );
}

export type RootProps = {
  /** Heading displayed in the center of the sheet. */
  title: ReactNode;
  /** Supporting copy under the heading. @default undefined */
  description?: ReactNode;
  /** Optional status mark above the heading. @default undefined */
  icon?: ReactNode;
  /** The sheet's palette and layout. @default "sign-in" */
  tone?: Tone;
  /** Alternate palette for application startup errors. @default undefined */
  palette?: BackdropProps["palette"];
  /** Non-content chrome such as a desktop window drag strip. @default undefined */
  chrome?: ReactNode;
  /** Controls or other content under the heading and description. @default undefined */
  children?: ReactNode;
};

/**
 * A viewport-height sheet for a standalone form or status, with centered content and a decorative background.
 *
 * Use when:
 * - signing in, onboarding, or waiting in a standalone flow
 * - replacing a full screen with a confirmation, error, or not-found state
 *
 * Don't use when:
 * - showing an empty or failed view inside an otherwise usable page: use Empty
 *
 * @kind layout
 */
export function Root({ title, description, icon, tone = "sign-in", palette, chrome, children }: RootProps) {
  const headingId = useId();
  const panel = tone === "panel-error";
  const Container = panel || tone === "error" || tone === "not-found" ? "div" : "main";
  const Heading = panel ? "h2" : "h1";

  return (
    <Container
      className={cx(
        "relative isolate flex p-4 text-ink",
        panel ? "min-h-0 flex-1 overflow-y-auto bg-surface" : "min-h-dvh",
      )}
    >
      {!panel && chrome}
      <Backdrop tone={tone} palette={palette} />
      <section
        aria-labelledby={headingId}
        data-screen-sheet-content={tone}
        className={cx(
          "relative m-auto flex w-full flex-col",
          tone === "onboarding" && "max-w-sheet-wide wrap-anywhere",
          tone !== "onboarding" && tone !== "closing" && "max-w-sm",
          panel || tone === "error" ? "gap-4" : "gap-6",
        )}
      >
        <div className="text-center">
          {icon != null && <div className="mb-4 flex justify-center">{icon}</div>}
          <Heading
            id={headingId}
            className={cx(
              "font-heading font-medium text-ink",
              panel ? "text-heading" : tone === "closing" ? "text-sheet-finale" : "text-h2 sm:text-h1",
            )}
          >
            {title}
          </Heading>
          {description && <p className="mt-2 text-body text-ink-muted">{description}</p>}
        </div>
        {children != null && <div className="flex flex-col gap-3">{children}</div>}
      </section>
    </Container>
  );
}
