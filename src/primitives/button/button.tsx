"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover active:not-data-disabled:bg-primary-hover",
  secondary:
    "bg-surface-muted text-ink hover:not-data-disabled:bg-secondary-hover active:not-data-disabled:bg-secondary-pressed",
  ghost: "text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
  danger:
    "bg-danger-subtle text-danger hover:not-data-disabled:bg-danger-subtle-pressed active:not-data-disabled:bg-danger-subtle-pressed",
  green:
    "tint-green button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  lichen:
    "tint-lichen button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  axolotl:
    "tint-axolotl button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  pollen:
    "tint-pollen button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  pond:
    "tint-pond button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  "tree-frog":
    "tint-tree-frog button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
} as const;

const sizeClasses = {
  compact: "min-h-6 gap-1 px-2 py-1 text-micro",
  sm: "min-h-7 gap-2 px-2 py-1 text-caption",
  md: "min-h-8 gap-2 px-3 py-1 text-body",
  lg: "min-h-10 gap-2 px-4 py-1 text-body",
  icon: "size-6 shrink-0",
} as const;

export type ButtonProps = Part<BaseButton.Props, "onClick"> & {
  /**
   * `primary` for the one main action on a surface, `secondary` for the others, `ghost` for toolbars and a row's menu
   * trigger, `danger` for a destructive action. The colored variants tint the button in a Greptile brand color, for the
   * occasional expressive action: reach for `green` first.
   * @default "secondary"
   */
  variant?: keyof typeof variantClasses;
  /**
   * The button's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. Next to a field, match the field's height.
   * `icon` is a 24px square for an icon-only button, which needs an `aria-label`.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * An icon before the label, in a 16px slot. It's decorative, so screen readers skip it.
   * @default undefined
   */
  leadingIcon?: ReactNode;
  /**
   * Shows a spinner in the icon slot and ignores presses until the action finishes. The button stays focusable and
   * keeps its label.
   * @default false
   */
  loading?: boolean;
};

/**
 * Runs an action on the current page.
 *
 * Use when:
 * - submitting or cancelling a form
 * - an action on the current page or item, such as Save, Export, Publish
 * - an icon-only action in a toolbar or row, labelled with aria-label
 *
 * Don't use when:
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 * - switching something on and off with the same button, such as a filter or Pause: use Toggle
 * - a filter in a row of filters above a list: use FilterChip
 *
 * @kind action
 */
export function Button({
  variant = "secondary",
  size = "md",
  leadingIcon,
  loading = false,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ButtonProps) {
  const icon = loading ? (
    <span className="size-3 rounded-full border border-current border-r-transparent motion-safe:animate-spin" />
  ) : (
    leadingIcon
  );

  return (
    <BaseButton
      {...strip(props)}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading && !disabled)}
      aria-busy={loading || undefined}
      data-loading={loading ? "" : undefined}
      className={cx(
        "inline-flex max-w-full items-center justify-center rounded-md text-center font-medium wrap-break-word outline-none select-none transition-colors ease-standard duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:not-data-loading:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
      )}
    >
      {icon == null || icon === false ? null : (
        <span aria-hidden="true" className="inline-flex size-4 shrink-0 items-center justify-center">
          {icon}
        </span>
      )}
      {size === "icon" && loading ? null : children}
    </BaseButton>
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ButtonProps, "variant" | "size">;
