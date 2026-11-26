"use client";

import { useEffect, useRef, useState } from "react";
import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Button } from "../../primitives/button/button";
import * as Field from "../../primitives/field/field";

type Unanswered =
  | {
      /** `choice` shows a button per choice, `freeform` a text box, and `answered` the answer the app recorded. */
      kind: "choice";
      /** The answers to pick from, one button each. Pressing one sends its `value` to `onAnswer`. */
      choices: readonly { value: string; label: string }[];
      /**
       * Adds an Other button that opens a text box, for an answer that isn't one of the choices.
       * @default false
       */
      allowOther?: boolean;
      /** Runs with the chosen value, or the written answer. */
      onAnswer: (value: string) => void;
      /**
       * Turns off the controls while the app records the answer. Buttons keep focus, so it isn't lost.
       * @default false
       */
      busy?: boolean;
    }
  | {
      kind: "freeform";
      /** Runs with the written answer. */
      onAnswer: (value: string) => void;
      /**
       * Turns off the controls while the app records the answer. Buttons keep focus, so it isn't lost.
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
} & (
  | Unanswered
  | {
      kind: "answered";
      /** The answer the app recorded, shown under the question. Line breaks in it are kept. */
      answer: string;
    }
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
  const { title, description, kind } = props;
  const card = useRef<HTMLElement>(null);
  const answering = useRef(false);

  // Once the app records the answer, the controls are gone; the card takes focus so it isn't dropped.
  useEffect(() => {
    if (kind !== "answered" || !answering.current) return;
    answering.current = false;
    if (document.activeElement === document.body) card.current?.focus();
  }, [kind]);

  return (
    <AgentCard
      ref={card}
      title={title}
      description={kind === "answered" ? props.answer : description}
      icon={<InfoIcon />}
      status={kind === "answered" ? "Answered" : undefined}
    >
      {props.kind !== "answered" && (
        <Controls
          key={kind}
          {...props}
          onAnswer={(value) => {
            answering.current = true;
            props.onAnswer(value);
          }}
        />
      )}
    </AgentCard>
  );
}

/** The choices or text box, labelled by the question. Remounts when the kind changes, so Other starts closed. */
function Controls(props: Unanswered & { title: string }) {
  const [other, setOther] = useState(false);
  return (
    <fieldset aria-label={props.title} className="grid min-w-0 gap-2">
      {props.kind === "choice" && (
        <div className="flex flex-wrap gap-2">
          {props.choices.map(({ value, label }) => (
            <Button
              key={value}
              type="button"
              size="sm"
              disabled={props.busy}
              focusableWhenDisabled
              onClick={() => props.onAnswer(value)}
            >
              {label}
            </Button>
          ))}
          {props.allowOther && (
            <Button
              type="button"
              size="sm"
              aria-expanded={other}
              disabled={props.busy}
              focusableWhenDisabled
              onClick={() => setOther(!other)}
            >
              Other
            </Button>
          )}
        </div>
      )}
      {(props.kind === "freeform" || other) && (
        <form
          className="grid gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            const answer = String(new FormData(event.currentTarget).get("answer") ?? "").trim();
            if (answer && !props.busy) props.onAnswer(answer);
          }}
        >
          <Field.Root name="answer">
            <Field.Textarea aria-label="Your answer" placeholder="Write your answer" rows={2} required disabled={props.busy} />
          </Field.Root>
          <div className="flex justify-end">
            <Button type="submit" size="sm" variant="primary" disabled={props.busy} focusableWhenDisabled>
              Send answer
            </Button>
          </div>
        </form>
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
