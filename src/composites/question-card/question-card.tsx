"use client";

import { AgentCard } from "../../primitives/agent-card/agent-card";
import { Badge } from "../../primitives/badge/badge";
import { Button } from "../../primitives/button/button";
import * as Field from "../../primitives/field/field";

export type QuestionCardProps = {
  title: string;
  description?: string;
} & (
  | { kind: "choice"; choices: readonly { value: string; label: string }[]; onAnswer: (value: string) => void; busy?: boolean }
  | { kind: "freeform"; onAnswer: (value: string) => void; busy?: boolean }
  | { kind: "answered"; answer: string }
);

/**
 * An inline question that an agent can surface and resolve in its own chat.
 *
 * Use when:
 * - the agent needs a choice or a written answer before continuing
 * - keeping the answer visible after the app records it
 *
 * @kind layout
 */
export function QuestionCard(props: QuestionCardProps) {
  const { title, description, kind } = props;
  return (
    <AgentCard
      title={title}
      description={kind === "answered" ? props.answer : description}
      icon={<InfoIcon />}
      status={kind === "answered" ? <Badge tone="success">Answered</Badge> : undefined}
    >
      {props.kind === "choice" && (
        <div className="flex flex-wrap gap-2">
          {props.choices.map(({ value, label }) => (
            <Button key={value} type="button" size="sm" disabled={props.busy} onClick={() => props.onAnswer(value)}>{label}</Button>
          ))}
        </div>
      )}
      {props.kind === "freeform" && (
        <form className="grid gap-2" onSubmit={event => {
          event.preventDefault();
          const answer = String(new FormData(event.currentTarget).get("answer") ?? "").trim();
          if (answer && !props.busy) props.onAnswer(answer);
        }}>
          <Field.Root name="answer">
            <Field.Textarea aria-label="Your answer" placeholder="Write your answer" rows={2} required disabled={props.busy} />
          </Field.Root>
          <div className="flex justify-end">
            <Button type="submit" size="sm" variant="primary" disabled={props.busy}>Send answer</Button>
          </div>
        </form>
      )}
    </AgentCard>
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
