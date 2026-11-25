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
    <article className="grid w-full max-w-sm min-w-0 gap-3 rounded-lg border border-line bg-surface p-3 text-ink shadow-raised">
      <div className="flex items-start gap-2">
        {icon && <span aria-hidden className="flex size-6 shrink-0 items-center justify-center text-ink-muted">{icon}</span>}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <p className="min-w-0 break-words text-body font-medium">{title}</p>
            {status}
          </div>
          {description && <p className="mt-1 break-words text-body text-ink-muted">{description}</p>}
        </div>
      </div>
      {children}
    </article>
  );
}
