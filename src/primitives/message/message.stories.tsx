import type { Story } from "../../stories";
import { Button } from "../button/button";
import { Message, type MessageProps } from "./message";

function Conversation() {
  return (
    <div role="log" aria-label="Conversation" className="grid gap-4">
      <Message author="user">Give checkout a calmer, clearer flow.</Message>
      <Message author="assistant" name="Studio" time={<time>Just now</time>}>
        I simplified the flow and kept the important details in view.
      </Message>
      <Message author="assistant" name="Studio" state="streaming" status="Updating checkout…">
        I’m simplifying the flow and checking the updated layout.
      </Message>
      <Message author="assistant" state="error">
        <div className="flex items-center gap-3">
          <p className="min-w-0 flex-1">I could not finish that request. Your work is saved.</p>
          <div className="shrink-0">
            <Button size="compact" variant="primary">Retry</Button>
          </div>
        </div>
      </Message>
    </div>
  );
}

export const Default: Story = { render: () => <Conversation /> };

const tones: Record<NonNullable<MessageProps["tone"]>, string> = {
  neutral: "Neutral",
  green: "Green",
  lichen: "Lichen",
  axolotl: "Axolotl",
  pollen: "Pollen",
  pond: "Pond",
  "tree-frog": "Tree Frog",
};

export const Tones: Story = {
  render: () => (
    <div role="log" aria-label="Conversation" className="grid gap-4">
      {Object.entries(tones).map(([tone, label]) => (
        <Message key={tone} author="user" tone={tone as keyof typeof tones} time={<time>Just now</time>}>
          {label}: give checkout a calmer, clearer flow.
        </Message>
      ))}
    </div>
  ),
};

export const NarrowViewport: Story = {
  render: () => (
    <div role="log" aria-label="Conversation" className="grid gap-4">
      <Message author="user" tone="green">
        Move the promo code field into the order summary, and check src/app/checkout/components/OrderSummaryPromoCodeField.tsx
      </Message>
      <Message author="assistant" name="Studio" time={<time>Just now</time>} state="streaming">
        I moved the promo code field under the subtotal, so it sits next to the totals it changes, and kept its validation
        message in place.
      </Message>
    </div>
  ),
  viewport: "mobile",
};
