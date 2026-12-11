import type { ReactElement, ReactNode } from "react";
import * as Item from "../../primitives/item/item";
import { Badge, type BadgeProps } from "../../primitives/badge/badge";

export type AgentCardProps = {
  /** What the agent asks or reports, in a short line, such as "Publish these changes?" */
  title: string;
  /**
   * A line of detail under the title, such as "Three files changed." Line breaks in it are kept.
   * @default undefined
   */
  description?: string;
  /**
   * A word or two on where the request stands, such as "Approved", shown next to the title.
   * @default undefined
   */
  status?: string;
  /**
   * A 16px icon before the title. It's decorative, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /** Semantic role of the card, which determines its brand color. @default "approval" */
  kind?: "approval" | "question" | "connection" | "result" | "tool" | "setting" | "credential";
  /** Highlights a pending action with a gently pulsing outline. @default false */
  attention?: boolean;
  /** De-emphasizes an inactive or expired card: removes semantic colors while keeping actions unmuted. @default false */
  muted?: boolean;
  /**
   * `raised` keeps the card's soft elevation shadow. `flat` removes it while keeping the hairline border, for routine,
   * media, or resolved cards.
   * @default "raised"
   */
  elevation?: "raised" | "flat";
  /**
   * Tightens the footer layout and truncates the title and description to one line, for compact media cards.
   * @default false
   */
  compact?: boolean;
  /**
   * A preview across the top of the card, cropped to 16:9: an `<img>` with alt text, or an `<iframe>` with a title.
   * @default undefined
   */
  media?: ReactElement;
  /**
   * One control beside the title, such as an Open button. More controls go in `children`, under the title.
   * @default undefined
   */
  action?: ReactNode;
  /**
   * Controls under the title, such as buttons.
   * @default undefined
   */
  children?: ReactNode;
};

// Keep common agent states consistent with the semantic badge palette.
const statusTones: Record<string, BadgeProps["tone"]> = {
  Approved: "success",
  "Approved for this session": "info",
  Rejected: "danger",
  Expired: "warning",
  Answered: "info",
  Saved: "success",
  "Ready to use": "success",
  Connected: "success",
  "Not connected": "neutral",
  "Action needed": "warning",
  Unavailable: "warning",
  Running: "info",
  Complete: "success",
  Done: "success",
  Failed: "danger",
  Delegated: "info",
  "In parallel": "info",
  Verified: "success",
  "Continue in Settings": "info",
  "Continue in Studio": "info",
};

const iconColorClasses = {
  approval: "tint-green",
  question: "tint-pond",
  connection: "tint-tree-frog",
  result: "tint-pollen",
  tool: "tint-axolotl",
  setting: "tint-axolotl",
  credential: "tint-pollen",
} as const;

/**
 * A card in a conversation for something an agent asks or reports, such as a request to approve or a finished change:
 * a title, a muted line of detail and status, and room for controls.
 *
 * Use when:
 * - showing an agent's request, action, or result inside a conversation, between Messages
 * - building a conversation card with its own controls or a preview, as ApprovalCard and ArtifactCard do
 *
 * Don't use when:
 * - asking a person to approve or reject an agent's action: use ApprovalCard
 * - asking a person a question: use QuestionCard
 * - reporting a tool the agent ran: use ToolCall
 * - showing something the agent made, such as code, an image or a document: use ArtifactCard
 * - recording work the agent handed to another agent: use AgentHandoff
 * - a file the person attached, with its upload state: use Attachment
 * - a message a person or the assistant sent: use Message
 * - a message about the page, outside a conversation: use Alert
 *
 * @kind layout
 */
export function AgentCard({
  title,
  description,
  status,
  icon,
  kind = "approval",
  attention = false,
  muted = false,
  elevation = "raised",
  compact = false,
  media,
  action,
  children,
}: AgentCardProps) {
  return (
    <div className="relative w-full max-w-sm">
      {attention && !muted && <span aria-hidden className="pointer-events-none absolute inset-0 z-10 rounded-xl tint-pond shadow-agent-attention motion-safe:animate-pulse" />}
      <Item.Root variant="card" elevation={elevation} density={compact ? "compact" : "default"}>
      {media && <Item.Header>{media}</Item.Header>}
      {icon && (
        <Item.Media>
          {muted ? (
            <span className="flex size-6 items-center justify-center rounded-md bg-surface-muted text-ink-muted">
              <span className="flex items-center justify-center grayscale">{icon}</span>
            </span>
          ) : (
            <span className={`button-tinted shadow-agent-icon flex size-6 items-center justify-center rounded-md ${iconColorClasses[kind]}`}>{icon}</span>
          )}
        </Item.Media>
      )}
      <Item.Content>
        <div className={compact ? "flex min-w-0 flex-nowrap items-center gap-2" : "flex min-w-0 flex-wrap items-center gap-2"}>
          <Item.Title size={compact ? "sm" : "md"} tone={muted ? "muted" : "ink"} truncate={compact}>
            {title}
          </Item.Title>
          {status && <Badge size="sm" tone={muted ? "neutral" : statusTones[status]}>{status}</Badge>}
        </div>
        {description && <Item.Description>{description}</Item.Description>}
      </Item.Content>
      {action && <Item.Actions>{action}</Item.Actions>}
      {children && <div className="grid min-w-0 gap-3">{children}</div>}
      </Item.Root>
    </div>
  );
}
