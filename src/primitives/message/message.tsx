import type { ReactNode } from "react";
import { cx } from "../../cx";

export type MessageProps = {
  /** Who sent it: `user` for the person using the app, `assistant` for the agent answering them. */
  author: "user" | "assistant";
  /**
   * The sender's name, shown above the message. An assistant's message shows "Assistant" without one.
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
  /** The message's text, which wraps however long it is. */
  children: ReactNode;
};

/**
 * A conversation message with room for author, time, and a streaming or error state.
 *
 * Use when:
 * - displaying a message that a person or assistant sent
 * - rendering app-owned streamed content with a separate status line
 *
 * @kind layout
 */
export function Message({ author, name, time, state = "complete", status, children }: MessageProps) {
  return (
    <article
      className={cx(
        "grid max-w-md min-w-0 gap-2 text-ink",
        author === "user" ? "ms-auto w-fit rounded-lg rounded-ee-sm bg-surface-muted px-4 py-3" : "w-full",
      )}
    >
      {(author === "assistant" || name || time) && (
        <header className="flex flex-wrap items-baseline justify-between gap-2 text-caption text-ink-muted">
          {name ?? (author === "assistant" ? "Assistant" : "You")}
          {time}
        </header>
      )}
      <div className={state === "error" ? "text-body wrap-break-word text-danger" : "text-body wrap-break-word"}>
        {children}
      </div>
      {(status || state === "streaming") && <output className="text-caption text-ink-muted">{status ?? "Working…"}</output>}
    </article>
  );
}
