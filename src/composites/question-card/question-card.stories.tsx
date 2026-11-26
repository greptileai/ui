import { useState } from "react";
import { Message } from "../../primitives/message/message";
import type { Story } from "../../stories";
import { QuestionCard } from "./question-card";

const choices = [
  { value: "Single page", label: "Single page" },
  { value: "Multiple steps", label: "Multiple steps" },
];

function Example({ freeform = false }: { freeform?: boolean }) {
  const [answer, setAnswer] = useState("");
  const title = freeform ? "What should the empty state say?" : "Which payment flow should I use?";
  if (answer) return <QuestionCard kind="answered" answer={answer} title={title} />;
  return freeform ? (
    <QuestionCard kind="freeform" title={title} description="I’ll use your answer in the draft." onAnswer={setAnswer} />
  ) : (
    <QuestionCard kind="choice" title={title} description="Choose a direction to continue." choices={choices} allowOther onAnswer={setAnswer} />
  );
}

export const Default: Story = { render: () => <Example /> };

export const Kinds: Story = {
  render: () => (
    <div className="grid gap-4">
      <Example />
      <Example freeform />
      <QuestionCard
        kind="choice"
        title="Which payment flow should I use?"
        choices={choices}
        busy
        onAnswer={() => {}}
      />
      <QuestionCard
        kind="answered"
        title="Should I show an order summary?"
        answer={"Yes, above the payment form.\nKeep the promo code field inside it."}
      />
    </div>
  ),
};

function ConversationExample() {
  const [answer, setAnswer] = useState("");
  const title = "Which payment flow should I use?";

  return (
    <div role="log" aria-label="Conversation" className="grid w-full max-w-sm gap-4">
      <Message author="user">Make checkout easier to use.</Message>
      <Message author="assistant" name="Studio">I can simplify the form. There are two ways to lay it out.</Message>
      {answer ? (
        <QuestionCard kind="answered" title={title} answer={answer} />
      ) : (
        <QuestionCard kind="choice" title={title} description="Choose a direction to continue." choices={choices} allowOther onAnswer={setAnswer} />
      )}
      {answer && <Message author="assistant" name="Studio">I’ll update the draft with that direction.</Message>}
    </div>
  );
}

export const InChat: Story = { render: () => <ConversationExample /> };

export const LongContent: Story = {
  render: () => (
    <QuestionCard
      kind="choice"
      title="Should the order summary stay beside the payment form on wide screens, or move above it everywhere?"
      description="Moving it changes the layout of src/app/checkout/components/OrderSummaryPromoCodeField.tsx."
      choices={[
        { value: "beside", label: "Keep it beside the payment form on wide screens" },
        { value: "above", label: "Move it above the payment form everywhere" },
      ]}
      allowOther
      onAnswer={() => {}}
    />
  ),
  viewport: "mobile",
};
