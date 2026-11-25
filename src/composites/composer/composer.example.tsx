import { Composer, type ComposerProps } from "@greptile/ui";

export function ConversationInput({ value, onValueChange, onSend }: ComposerProps) {
  return <Composer value={value} onValueChange={onValueChange} onSend={onSend} />;
}
