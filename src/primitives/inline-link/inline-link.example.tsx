import { InlineLink, Message } from "@greptile/ui";

export function SentMention({ onOpenMention }: { onOpenMention: () => void }) {
  return (
    <Message author="user" tone="lichen">
      Ask <InlineLink onClick={onOpenMention}>@mia</InlineLink> and <InlineLink>@sam</InlineLink> to read the{" "}
      <InlineLink href="/docs/checkout">checkout notes</InlineLink>.
    </Message>
  );
}
