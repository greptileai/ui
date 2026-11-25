import type { ReactNode } from "react";

export type StatePanelProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
};

/**
 * A raised panel explaining why content is unavailable and what the user can do next.
 *
 * Use when:
 * - a view is empty, such as a project with no tasks or a search with no results
 * - a view could not load and the user can retry or request access
 * Don't use when:
 * - content is still loading: use Skeleton
 * - existing content remains usable while a message is shown: use Alert
 *
 * @kind layout
 */
export function StatePanel({ title, description, icon, action }: StatePanelProps) {
  return (
    <section className="feedback-panel flex w-full max-w-sm items-center gap-3">
      <div className="flex min-w-0 flex-1 items-start gap-2">
        {icon && <span aria-hidden className="mt-1 flex size-4 shrink-0 items-center justify-center">{icon}</span>}
        <div className="grid min-w-0 gap-1">
          <h2 className="break-words text-body font-medium">{title}</h2>
          {description && <p className="break-words text-description text-field-muted">{description}</p>}
        </div>
      </div>
      {action && <div className="max-w-1/2 shrink-0">{action}</div>}
    </section>
  );
}
