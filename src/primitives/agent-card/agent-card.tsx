import type { ReactNode } from "react";

export type AgentCardProps = {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  status?: ReactNode;
  children?: ReactNode;
};

/**
 * A compact conversation surface for an agent's request, action, or result.
 *
 * Use when:
 * - composing an inline agent card with a title and optional details, status, and controls
 *
 * @kind layout
 */
export function AgentCard({ title, description, icon, status, children }: AgentCardProps) {
  return (
    <article className="grid w-full max-w-sm min-w-0 gap-3 rounded-lg border border-line bg-surface p-3 text-ink shadow-surface-raised">
      <div className="flex items-center gap-2">
        {icon && <span aria-hidden className="flex size-6 shrink-0 items-center justify-center text-ink-muted">{icon}</span>}
        <div className="min-w-0 flex-1">
          <p className="break-words text-body">{title}</p>
          {(description || status) && (
            <p className="mt-1 break-words text-caption text-ink-muted">
              {description && <span>{description}</span>}
              {description && status && " · "}
              {status && <span>{status}</span>}
            </p>
          )}
        </div>
      </div>
      {children}
    </article>
  );
}
