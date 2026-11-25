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
    <section className="feedback-panel grid w-full max-w-sm justify-items-start gap-3">
      {icon && <span aria-hidden className="flex size-4 items-center justify-center">{icon}</span>}
      <div className="grid min-w-0 gap-1">
        <h2 className="break-words text-title font-medium">{title}</h2>
        {description && <p className="break-words text-description text-field-muted">{description}</p>}
      </div>
      {action}
    </section>
  );
}
