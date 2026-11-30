import { Message } from "@greptile/ui";

type ChatMessage = { id: string; author: "user" | "assistant"; text: string; streaming: boolean };

export function Conversation({ messages }: { messages: ChatMessage[] }) {
  return (
    <div role="log" aria-label="Conversation" className="grid gap-4">
      {messages.map(message => (
        <Message
          key={message.id}
          author={message.author}
          name={message.author === "assistant" ? "Studio" : undefined}
          state={message.streaming ? "streaming" : "complete"}
        >
          {message.text}
        </Message>
      ))}
    </div>
  );
}
