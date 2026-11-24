import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { Styling } from "../../part";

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
function Root({
  tone = "info",
  live = false,
  className,
  children,
}: { tone?: keyof typeof toneClasses; live?: boolean; children: ReactNode } & Styling) {
  return (
    <div
      role={live ? (tone === "danger" ? "alert" : "status") : undefined}
      className={cx("flex flex-col gap-1 rounded-lg p-4 text-md", toneClasses[tone], className)}
    >
      {children}
    </div>
  );
}

function Title({ className, children }: { children: ReactNode } & Styling) {
  return <p className={cx("font-semibold", className)}>{children}</p>;
}

function Description({ className, children }: { children: ReactNode } & Styling) {
  return <p className={cx("text-ink", className)}>{children}</p>;
}

/** Buttons that act on the message, such as Try again or Restore project. */
function Actions({ className, children }: { children: ReactNode } & Styling) {
  return <div className={cx("flex flex-wrap gap-2 pt-2", className)}>{children}</div>;
}

export const Alert = Object.freeze({ Root, Title, Description, Actions });
