"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover",
  secondary:
    "border border-line bg-surface text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
  danger: "bg-danger text-on-danger hover:not-data-disabled:bg-danger-hover",
  ghost: "text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
} as const;

const sizeClasses = {
  sm: "h-7 px-2 text-caption",
  md: "h-8 px-3 text-body",
} as const;

export type ButtonProps = Part<BaseButton.Props> & {
  /**
   * `primary` for the one main action on a surface, `danger` for a destructive action, `ghost` for an icon button or
   * a row's menu trigger.
   * @default "secondary"
   */
  variant?: keyof typeof variantClasses;
  /** @default "md" */
  size?: keyof typeof sizeClasses;
};

/**
 * Runs an action on the current page.
 *
 * Use when:
 * - submitting or cancelling a form
 * - an action on the current page or item, such as Save, Export, Publish
 *
 * Don't use when:
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 *
 * @kind action
 */
export function Button({ variant = "secondary", size = "md", ...props }: ButtonProps) {
  return (
    <BaseButton
      {...strip(props)}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap outline-none select-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
      )}
    />
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ButtonProps, "variant" | "size">;
