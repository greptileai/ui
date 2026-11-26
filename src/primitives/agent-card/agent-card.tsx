import type { ReactNode, Ref } from "react";

export type AgentCardProps = {
  /** What the agent asks or reports, in a short line, such as "Publish these changes?" */
  title: string;
  /**
   * A line of detail under the title, such as "Three files changed." Line breaks in it are kept.
   * @default undefined
   */
  description?: string;
  /**
   * A word or two on where the request stands, such as "Approved", shown after the description.
   * @default undefined
   */
  status?: string;
  /**
   * A 16px icon before the title. It's decorative, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * The card's element. Code can focus the card, so it can hold focus when its controls go away, such as after an
   * answer.
   * @default undefined
   */
  ref?: Ref<HTMLElement>;
  /**
   * Controls under the title, such as buttons.
   * @default undefined
   */
  children?: ReactNode;
};

/**
 * A card in a conversation for something an agent asks or reports, such as a request to approve or a finished change:
 * a title, a muted line of detail and status, and room for controls.
 *
 * Use when:
 * - showing an agent's request, action, or result inside a conversation, between Messages
 * - building a conversation card with its own controls, as ApprovalCard and QuestionCard do
 *
 * Don't use when:
 * - asking a person to approve or reject an agent's action: use ApprovalCard
 * - asking a person a question: use QuestionCard
 * - a message a person or the assistant sent: use Message
 * - a message about the page, outside a conversation: use Alert
 *
 * @kind layout
 */
export function AgentCard({ title, description, status, icon, ref, children }: AgentCardProps) {
  return (
    <article
      ref={ref}
      tabIndex={-1}
      className="grid w-full max-w-sm min-w-0 gap-3 rounded-lg border border-line bg-surface p-3 text-ink shadow-surface-raised outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus"
    >
      <div className="flex items-center gap-2">
        {icon && <span aria-hidden className="flex size-6 shrink-0 items-center justify-center text-ink-muted">{icon}</span>}
        <div className="min-w-0 flex-1">
          <p className="text-body wrap-anywhere">{title}</p>
          {(description || status) && (
            <p className="mt-1 text-caption whitespace-pre-line text-ink-muted wrap-anywhere">
              {description}
              {description && status && " · "}
              {status}
            </p>
          )}
        </div>
      </div>
      {children}
    </article>
  );
}
