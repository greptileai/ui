import type { ReactNode } from "react";
import { cx } from "../../cx";

/** The tone colors the background and the title; the description stays in body ink for readability. */
const toneClasses = {
  neutral: "bg-surface-muted text-ink",
  info: "bg-info-subtle text-info",
  success: "bg-success-subtle text-success",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
} as const;

/**
 * `live`: announce the message to screen readers when it appears, for messages that show up after an action
 * ("Link copied", "Couldn't save changes"). Leave it off for messages that are there when the page loads.
 */
export function Root({
  tone = "info",
  live = false,
  children,
}: {
  tone?: keyof typeof toneClasses;
  live?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      className={cx("flex flex-col gap-1 rounded-lg p-4 text-body", toneClasses[tone])}
    >
      {children}
    </div>
  );
}

export function Title({ children }: { children: ReactNode }) {
  return <p className="font-semibold">{children}</p>;
}

export function Description({ children }: { children: ReactNode }) {
  return <p className="text-ink">{children}</p>;
}

/** Buttons that act on the message, such as Try again or Restore project. */
export function Actions({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap gap-2 pt-2">{children}</div>;
}
