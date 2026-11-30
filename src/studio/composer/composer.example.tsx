import { Composer, type ComposerProps } from "@greptile/ui/studio";

export function ConversationInput({ value, onValueChange, onSend }: ComposerProps) {
  return <Composer value={value} onValueChange={onValueChange} onSend={onSend} />;
}
