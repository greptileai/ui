"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

/** Each variant is a Button look at rest, and one step stronger while pressed. */
const variantClasses = {
  ghost:
    "text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed data-pressed:bg-surface-muted data-pressed:shadow-surface-control data-pressed:hover:not-data-disabled:bg-surface-pressed",
  secondary:
    "shadow-surface-control bg-surface-muted text-ink hover:not-data-disabled:bg-surface-pressed active:not-data-disabled:bg-surface-pressed data-pressed:bg-primary/90 data-pressed:text-on-primary data-pressed:hover:not-data-disabled:bg-primary-hover/90 data-pressed:active:not-data-disabled:bg-primary-hover/90",
} as const;

/** Button's heights, so a Toggle lines up with the Buttons beside it. */
const sizeClasses = {
  compact: "min-h-6 gap-1 px-2 py-1 text-micro",
  sm: "min-h-7 gap-2 px-2 py-1 text-caption",
  md: "min-h-8 gap-2 px-3 py-1 text-body",
  lg: "min-h-10 gap-2 px-4 py-1 text-body",
  icon: "size-6 shrink-0",
} as const;

export type ToggleProps = Omit<Part<BaseToggle.Props>, "value" | "nativeButton"> & {
  /**
   * `ghost` for filters and toolbar options: plain at rest, filled like a secondary Button while pressed. `secondary`
   * for a control among other Buttons, such as Pause: a secondary Button at rest, filled like a primary one while
   * pressed.
   * @default "ghost"
   */
  variant?: keyof typeof variantClasses;
  /**
   * The same heights as Button: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. `icon` is a 24px square for an
   * icon-only toggle, which needs an `aria-label`.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
};

/**
 * A button that stays on or off until it's pressed again. Its label stays the same in both states; screen readers
 * announce whether it's pressed.
 *
 * Use when:
 * - an on/off option among other controls, such as Owners only in a table's bar of search and filters
 * - pausing, muting or pinning something, where pressing the same button again undoes it
 * - a formatting option in a toolbar, such as Bold, labelled with aria-label when it shows only an icon
 *
 * Don't use when:
 * - a filter in a row of filter chips above a list, which people turn on or off and remove: use FilterChip
 * - running an action once, such as Save or Export: use Button
 * - an on/off setting in a settings list that takes effect as soon as it's flipped: use Switch
 * - a yes/no choice that's saved when the form is submitted: use Checkbox
 *
 * @kind action
 */
export function Toggle({ variant = "ghost", size = "md", ...props }: ToggleProps) {
  return (
    <BaseToggle
      {...strip(props)}
      className={cx(
        "inline-flex max-w-full items-center justify-center rounded-md text-center font-medium wrap-break-word outline-none select-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
      )}
    />
  );
}
