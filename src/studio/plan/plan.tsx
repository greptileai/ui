"use client";

import { CaretDownIcon, CaretRightIcon, CheckSquareIcon, ListChecksIcon, SquareIcon } from "@phosphor-icons/react/ssr";
import { useState, type CSSProperties } from "react";
import { cx } from "../../cx";
import { Badge } from "../../primitives/badge/badge";
import * as Collapsible from "../../primitives/collapsible/collapsible";

const stateLabels = { idle: "Not started", working: "In progress", complete: "Complete" } as const;

const stateIcons = { idle: SquareIcon, working: SquareIcon, complete: CheckSquareIcon } as const;

/** The mark's color. The working step's mark is tinted; finished and pending ones stay neutral. */
const markClasses = {
  idle: "text-ink-muted",
  working: "text-info",
  complete: "text-ink",
} as const;

const markWeights = { idle: "regular", working: "duotone", complete: "fill" } as const;

/** The step being worked on stands out; the others step back. */
const rowClasses = {
  idle: "text-ink-muted",
  working: "bg-surface-muted font-medium text-ink",
  complete: "text-ink-muted",
} as const;

export type PlanProps = {
  /**
   * The plan's steps, in order. `id` stays the same while a step's state changes; `state` is `idle` for a step that
   * hasn't started.
   */
  steps: readonly { id: string; title: string; state: keyof typeof stateLabels }[];
  /**
   * The plan's heading, also the list's name for screen readers.
   * @default "Plan"
   */
  title?: string;
  /**
   * A muted line under the steps, such as "Later steps weren't sent." It stays visible when the steps are hidden.
   * @default undefined
   */
  note?: string;
  /**
   * `raised` keeps the card's soft elevation shadow. `flat` removes it while keeping the hairline border.
   * @default "raised"
   */
  elevation?: "raised" | "flat";
};

/**
 * The plan an agent is following, inside a conversation: a card with how many steps are done, and the steps in order,
 * each with a mark for whether it's done, in progress or not started. A plan that's already finished when it appears
 * starts with its steps hidden behind a button. Screen readers announce a step when its state changes.
 *
 * Use when:
 * - an agent shares or updates the list of steps it means to take, such as a to-do list it ticks off as it works
 *
 * Don't use when:
 * - the steps of a run as they happen, each with its own detail or failure: use ActivityTimeline
 * - one status line for the agent or a run: use AgentActivity
 *
 * @kind layout
 */
export function Plan({ steps, title = "Plan", note, elevation = "raised" }: PlanProps) {
  const done = steps.filter((step) => step.state === "complete").length;
  const finished = steps.length > 0 && done === steps.length;
  const [open, setOpen] = useState(!finished);
  const percent = steps.length ? (done / steps.length) * 100 : 0;
  const Caret = open ? CaretDownIcon : CaretRightIcon;

  return (
    <div
      className={cx(
        "w-full min-w-0 overflow-hidden rounded-xl border border-line bg-surface text-ink",
        elevation === "raised" && "shadow-surface-raised",
      )}
    >
      <Collapsible.Root open={open} onOpenChange={setOpen}>
        <div className="flex w-full min-w-0 items-center gap-2 px-3 py-2">
          <span aria-hidden className="flex size-6 shrink-0 items-center justify-center rounded-md button-tinted shadow-agent-icon tint-pond">
            <ListChecksIcon className="size-4" />
          </span>
          <span className="min-w-0 font-heading text-body font-medium text-ink wrap-anywhere">{title}</span>
          <span className="flex shrink-0">
            <Badge size="sm" tone="neutral">
              {done} of {steps.length}
            </Badge>
          </span>
          <span className="ms-auto flex shrink-0 items-center gap-2">
            <span aria-hidden className="flex h-1 w-12 overflow-hidden rounded-full bg-surface-muted">
              <span style={{ "--plan-progress": `${percent}%` } as CSSProperties} className="h-full w-(--plan-progress) rounded-full bg-ink transition-all ease-standard duration-standard" />
            </span>
            <Collapsible.Trigger variant="ghost" size="icon" aria-label={open ? "Hide steps" : "Show steps"}>
              <Caret weight="bold" aria-hidden className="size-4 text-ink-muted" />
            </Collapsible.Trigger>
          </span>
        </div>
        <Collapsible.Panel>
          <div className="border-t border-line p-1">
            <ol aria-label={title} className="grid gap-0.5">
              {steps.map(({ id, title: stepTitle, state }) => {
                const Mark = stateIcons[state];
                return (
                  <li key={id} className={cx("flex min-w-0 items-start gap-2 rounded-lg px-2 py-1 text-body", rowClasses[state])}>
                    <Mark weight={markWeights[state]} aria-hidden className={cx("mt-0.5 size-4 shrink-0", markClasses[state])} />
                    <output className="min-w-0 wrap-anywhere">
                      {stepTitle}
                      <span className="sr-only">, {stateLabels[state]}</span>
                    </output>
                  </li>
                );
              })}
            </ol>
          </div>
        </Collapsible.Panel>
        {note && <p className="px-3 pb-2 text-caption text-ink-muted">{note}</p>}
      </Collapsible.Root>
    </div>
  );
}
