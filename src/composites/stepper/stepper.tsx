import { CheckIcon } from "@phosphor-icons/react/ssr";
import { Badge } from "../../primitives/badge/badge";
import { Icon } from "../../primitives/icon/icon";
import { Description } from "../../primitives/item/item";

export type StepperStep = {
  /** Unique identifier within the list. */
  value: string;
  /** Short, visible name of the step. */
  label: string;
};

export type StepperProps = {
  /** Accessible name for the ordered list of steps. */
  label: string;
  /** Steps in the order people complete them. */
  steps: readonly StepperStep[];
  /** Value of the current step. Omit it when no step is active. @default undefined */
  current?: string;
  /** Number of leading steps already completed. Steps after the first incomplete one are locked. */
  completed: number;
};

/**
 * Shows where someone is in a sequence of named form steps. The form owns navigation and validation.
 *
 * Use when:
 * - a form has ordered stages, each with its own fields and validation
 * - people need to see which steps are complete, current, or still locked
 *
 * Don't use when:
 * - switching freely between peer views: use Tabs
 * - showing how far a single task has got: use Progress
 *
 * @kind layout
 */
export function Stepper({ label, steps, current, completed }: StepperProps) {
  if (steps.length === 0) return null;
  const currentIndex = steps.findIndex((step) => step.value === current);

  return (
    <div className="flex flex-col gap-2">
      <Description>
        {currentIndex === -1
          ? `${completed} of ${steps.length} steps complete`
          : `Step ${currentIndex + 1} of ${steps.length}`}
      </Description>
      <ol aria-label={label} className="flex flex-wrap items-center gap-2">
        {steps.map((step, index) => {
          const active = index === currentIndex;
          const complete = !active && index < completed;
          const locked = !active && index > completed;

          return (
            <li
              key={step.value}
              aria-current={active ? "step" : undefined}
              className="flex min-w-0 max-w-full"
            >
              <Badge tone={active || complete ? "success" : "neutral"} variant={active ? "outlined" : "soft"} wrap>
                {complete && <Icon icon={CheckIcon} size="xs" weight="bold" />}
                {index + 1}. {step.label}
                {complete && <span className="sr-only"> · Complete</span>}
                {locked && " · Locked"}
              </Badge>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
