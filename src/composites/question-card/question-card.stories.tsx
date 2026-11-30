import { useState } from "react";
import { Message } from "../../primitives/message/message";
import type { Story } from "../../stories";
import { QuestionCard } from "./question-card";

const choices = [
  { value: "Single page", label: "Single page" },
  { value: "Multiple steps", label: "Multiple steps" },
];

function Example({ freeform = false }: { freeform?: boolean }) {
  const [answer, setAnswer] = useState<string>();
  const title = freeform ? "What should the empty state say?" : "Which payment flow should I use?";
  return freeform ? (
    <QuestionCard kind="freeform" title={title} description="I’ll use your answer in the draft." answer={answer} onAnswer={setAnswer} />
  ) : (
    <QuestionCard
      kind="choice"
      title={title}
      description="Choose a direction to continue."
      choices={choices}
      allowOther
      answer={answer}
      onAnswer={setAnswer}
    />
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
        kind="freeform"
        title="Should I show an order summary?"
        answer={"Yes, above the payment form.\nKeep the promo code field inside it."}
        onAnswer={() => {}}
      />
    </div>
  ),
};

function ConversationExample() {
  const [answer, setAnswer] = useState<string>();
  const title = "Which payment flow should I use?";

  return (
    <div role="log" aria-label="Conversation" className="grid w-full max-w-sm gap-4">
      <Message author="user">Make checkout easier to use.</Message>
      <Message author="assistant" name="Studio">I can simplify the form. There are two ways to lay it out.</Message>
      <QuestionCard
        kind="choice"
        title={title}
        description="Choose a direction to continue."
        choices={choices}
        allowOther
        answer={answer}
        onAnswer={setAnswer}
      />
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
