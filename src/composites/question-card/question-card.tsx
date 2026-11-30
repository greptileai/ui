"use client";

import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";
import * as Collapsible from "../../primitives/collapsible/collapsible";
import * as Field from "../../primitives/field/field";

type Answering = {
  /** Runs with the chosen value, or the written answer. */
  onAnswer: (value: string) => void;
  /**
   * The answer the app recorded, shown under the question. Line breaks in it are kept. The controls stay, turned off,
   * so the one pressed keeps focus.
   * @default undefined
   */
  answer?: string;
  /**
   * Turns off the controls while the app records the answer. They keep focus, so it isn't lost.
   * @default false
   */
  busy?: boolean;
};

export type QuestionCardProps = {
  /** The question, such as "Which payment flow should I use?" It also names the answer controls for screen readers. */
  title: string;
  /**
   * A line of context, such as "Choose a direction to continue." Once answered, the answer shows here instead.
   * @default undefined
   */
  description?: string;
} & Answering &
  (
    | {
        /** `choice` shows a button per choice, and `freeform` a text box. */
        kind: "choice";
        /** The answers to pick from, one button each. Pressing one sends its `value` to `onAnswer`. */
        choices: readonly { value: string; label: string }[];
        /**
         * Adds an Other button that opens a text box, for an answer that isn't one of the choices.
         * @default false
         */
        allowOther?: boolean;
      }
    | { kind: "freeform" }
  );

/**
 * An agent's question to a person, inside the conversation: answered by pressing a choice or writing a reply, and then
 * showing the answer the app recorded.
 *
 * Use when:
 * - an agent needs a person to pick between a few directions before it continues
 * - an agent needs a written answer, or one outside its choices: use `allowOther`
 * - keeping the answer visible in the conversation afterwards
 *
 * Don't use when:
 * - a yes or no approval of an agent's action: use ApprovalCard
 * - choosing a value in a form, outside a conversation: use Select
 *
 * @kind layout
 */
export function QuestionCard(props: QuestionCardProps) {
  const { title, description, answer } = props;
  const answered = answer !== undefined;

  return (
    <AgentCard
      title={title}
      description={answered ? answer : description}
      icon={<InfoIcon />}
      status={answered ? "Answered" : undefined}
    >
      <Controls key={props.kind} {...props} />
    </AgentCard>
  );
}

/**
 * The choices or text box, labelled by the question. They stay once answered, turned off but focusable, so the pressed
 * one keeps focus. Remounts when the kind changes, so Other starts closed.
 */
function Controls(props: QuestionCardProps) {
  const off = props.busy || props.answer !== undefined;
  const answerForm = (
    <form
      className="grid gap-2"
      onSubmit={(event) => {
        event.preventDefault();
        const answer = String(new FormData(event.currentTarget).get("answer") ?? "").trim();
        if (answer && !off) props.onAnswer(answer);
      }}
    >
      <Field.Root name="answer">
        <Field.Textarea aria-label="Your answer" placeholder="Write your answer" rows={2} required disabled={off} />
      </Field.Root>
      <div className="flex justify-end">
        <Button type="submit" size="sm" variant="primary" disabled={off} focusableWhenDisabled>
          Send answer
        </Button>
      </div>
    </form>
  );

  return (
    <fieldset aria-label={props.title} className="grid min-w-0 gap-2">
      {props.kind === "choice" ? (
        <Collapsible.Root>
          <div className="flex flex-wrap gap-2">
            {props.choices.map(({ value, label }) => (
              <Button key={value} type="button" size="sm" disabled={off} focusableWhenDisabled onClick={() => props.onAnswer(value)}>
                {label}
              </Button>
            ))}
            {props.allowOther && (
              <Collapsible.Trigger type="button" size="sm" disabled={off}>
                Other
              </Collapsible.Trigger>
            )}
          </div>
          {props.allowOther && <Collapsible.Panel>{answerForm}</Collapsible.Panel>}
        </Collapsible.Root>
      ) : (
        answerForm
      )}
    </fieldset>
  );
}

function InfoIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" className="size-4">
      <circle cx="8" cy="8" r="6.25" />
      <path d="M8 7.25v4" />
      <circle cx="8" cy="5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}
