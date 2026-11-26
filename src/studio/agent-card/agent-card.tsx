import type { ReactElement, ReactNode } from "react";
import * as Item from "../../primitives/item/item";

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
export function AgentCard({ title, description, status, icon, media, action, children }: AgentCardProps) {
  return (
    <Item.Root variant="card">
      {media && <Item.Header>{media}</Item.Header>}
      {icon && <Item.Media>{icon}</Item.Media>}
      <Item.Content>
        <Item.Title>{title}</Item.Title>
        {(description || status) && (
          <Item.Description>
            {description}
            {description && status && " · "}
            {status}
          </Item.Description>
        )}
      </Item.Content>
      {action && <Item.Actions>{action}</Item.Actions>}
      {children && <div className="grid min-w-0 gap-3">{children}</div>}
    </Item.Root>
  );
}
