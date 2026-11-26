import type { ReactNode } from "react";
import { cx } from "../../cx";

const toneClasses = {
  neutral: "bg-surface-muted text-ink",
  green: "tint-green surface-tinted",
  lichen: "tint-lichen surface-tinted",
  axolotl: "tint-axolotl surface-tinted",
  pollen: "tint-pollen surface-tinted",
  pond: "tint-pond surface-tinted",
  "tree-frog": "tint-tree-frog surface-tinted",
} as const;

export type MessageProps = {
  /** Who sent it: `user` for the person using the app, `assistant` for the agent answering them. */
  author: "user" | "assistant";
  /**
   * The sender's name, shown above the message. Without one, an assistant's message shows "Assistant", and a person's
   * message shows no header but tells screen readers it's from "You".
   * @default undefined
   */
  name?: string;
  /**
   * When it was sent, shown beside the name, as a `<time>` element: `<time dateTime="…">Just now</time>`.
   * @default undefined
   */
  time?: ReactNode;
  /**
   * `streaming` while the reply is still arriving, `error` when it couldn't be finished.
   * @default "complete"
   */
  state?: "complete" | "streaming" | "error";
  /**
   * What the assistant is doing, shown under the message, such as "Updating checkout…". A streaming message shows
   * "Working…" without one.
   * @default undefined
   */
  status?: string;
  /**
   * The color of the person's own bubble: `neutral`, or the Greptile brand color they picked for their messages. Only
   * `user` messages have a bubble, so an assistant's message ignores it. A failed message stays neutral, so its red text
   * reads.
   * @default "neutral"
   */
  tone?: keyof typeof toneClasses;
  /** The message's text, which wraps however long it is. */
  children: ReactNode;
};

/**
 * One message in a conversation with an assistant, with its author, time, and a streaming or error state. The person's
 * messages sit in a bubble at the end of the line; the assistant's are plain text under its name. Put a conversation's
 * messages in an element with `role="log"` and a label, so screen readers announce new ones.
 *
 * Use when:
 * - displaying a message that a person or assistant sent
 * - coloring a person's own messages with the brand color they picked
 * - rendering app-owned streamed content with a separate status line
 *
 * Don't use when:
 * - a message about the page or the result of an action, outside a conversation: use Alert
 * - writing or recording the next message: use ComposerSurface
 *
 * @kind layout
 */
export function Message({ author, name, time, state = "complete", status, tone = "neutral", children }: MessageProps) {
  const bubbleTone = state === "error" ? "neutral" : tone;
  // A tinted bubble's label color (from surface-tinted) is the one that reads on it, so its name, time and status keep it.
  const tinted = author === "user" && bubbleTone !== "neutral";
  return (
    <article
      className={cx(
        "grid max-w-md min-w-0 gap-2",
        author === "user"
          ? cx("ms-auto w-fit rounded-lg rounded-ee-sm px-4 py-3", toneClasses[bubbleTone])
          : "w-full text-ink",
      )}
    >
      {/* A person's message without a name or time shows no header, but screen readers still hear who sent it. */}
      <header
        className={
          author === "assistant" || name || time
            ? cx("flex flex-wrap items-baseline justify-between gap-2 text-caption", !tinted && "text-ink-muted")
            : "sr-only"
        }
      >
        {name ?? (author === "assistant" ? "Assistant" : "You")}
        {time}
      </header>
      <div className={state === "error" ? "text-body wrap-anywhere text-danger" : "text-body wrap-anywhere"}>
        {children}
      </div>
      {(status || state === "streaming") && (
        <output className={cx("text-caption", !tinted && "text-ink-muted")}>{status ?? "Working…"}</output>
      )}
    </article>
  );
}
