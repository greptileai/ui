import { QuestionCard } from "@greptile/ui/studio";

export function Example({ answer }: { answer: (value: string) => void }) {
  return (
    <QuestionCard
      kind="choice"
      title="Which payment flow should I use?"
      choices={[
        { value: "single", label: "Single page" },
        { value: "steps", label: "Multiple steps" },
      ]}
      allowOther
      onAnswer={answer}
    />
  );
}
