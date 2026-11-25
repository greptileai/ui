import { Message } from "@greptile/ui";

export function AssistantMessage({ response, streaming }: { response: string; streaming: boolean }) {
  return <Message author="assistant" name="Studio" state={streaming ? "streaming" : "complete"}>{response}</Message>;
}
