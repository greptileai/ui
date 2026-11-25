"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const variantClasses = {
  primary:
    "surface-primary shadow-button-control inset-shadow-primary-rim bg-primary-surface hover:not-data-disabled:bg-primary-surface-hover active:not-data-disabled:bg-primary-surface-hover",
  secondary:
    "shadow-button-control bg-button-secondary text-button-secondary-ink hover:not-data-disabled:bg-button-pressed active:not-data-disabled:bg-button-pressed",
  danger: "surface-danger bg-button-danger text-button-danger-ink hover:not-data-disabled:text-button-danger-hover active:not-data-disabled:text-button-danger-hover",
  ghost: "text-button-ink hover:not-data-disabled:bg-button-muted active:not-data-disabled:bg-button-pressed",
  "greptile-green":
    "surface-tinted surface-tint-greptile-green-tint surface-ink-greptile-green-ink hover:not-data-disabled:surface-tint-greptile-green-pressed active:not-data-disabled:surface-tint-greptile-green-pressed",
  seafoam:
    "surface-tinted surface-tint-seafoam-subtle surface-ink-seafoam-ink hover:not-data-disabled:surface-tint-seafoam-pressed active:not-data-disabled:surface-tint-seafoam-pressed",
  lilac:
    "surface-tinted surface-tint-accent-subtle surface-ink-accent hover:not-data-disabled:surface-tint-accent-pressed active:not-data-disabled:surface-tint-accent-pressed",
  pollen:
    "surface-tinted surface-tint-pollen-subtle surface-ink-pollen-ink hover:not-data-disabled:surface-tint-pollen-pressed active:not-data-disabled:surface-tint-pollen-pressed",
  pond:
    "surface-tinted surface-tint-pond-tint surface-ink-pond-ink hover:not-data-disabled:surface-tint-pond-pressed active:not-data-disabled:surface-tint-pond-pressed",
  lavender:
    "surface-tinted surface-tint-lavender-tint surface-ink-lavender-ink hover:not-data-disabled:surface-tint-lavender-pressed active:not-data-disabled:surface-tint-lavender-pressed",
} as const;

const sizeClasses = {
  compact: "min-h-control-compact gap-1 rounded-control-compact px-2 py-1 text-control-compact control-label-compact",
  sm: "min-h-7 gap-2 rounded-md px-2 py-1 text-caption",
  md: "min-h-8 gap-2 rounded-md px-3 py-1 text-body",
  lg: "min-h-10 gap-2 rounded-md px-4 py-1 text-body",
  icon: "size-control-compact shrink-0 rounded-control-compact",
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
  leadingIcon?: ReactNode;
  loading?: boolean;
};

/**
 * Runs an action on the current page.
 *
 * Use when:
 * - submitting or cancelling a form
 * - running an action on the current page or item, such as Save, Export, or Publish
 * - adding an expressive action: prefer Greptile Green among the colored variants
 * - showing an icon beside the label: pass leadingIcon
 * - matching a field in a row: choose the same control size
 * - showing an icon-only action: use size="icon" with an accessible name
 * - showing progress during an action: set loading to keep focus and prevent repeat activation
 *
 * Don't use when:
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 *
 * @kind action
 */
export function Button({
  variant = "secondary",
  size = "md",
  leadingIcon,
  children,
  loading = false,
  disabled,
  focusableWhenDisabled,
  "aria-busy": ariaBusy,
  ...props
}: ButtonProps) {
  const icon = loading
    ? <span className="size-3 rounded-full border border-current border-r-transparent motion-safe:animate-control-spin" />
    : leadingIcon;

  return (
    <BaseButton
      {...strip(props)}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading && !disabled)}
      aria-busy={loading || ariaBusy}
      data-loading={loading ? "" : undefined}
      className={cx(
        "inline-flex max-w-full items-center justify-center text-center font-medium wrap-anywhere outline-none select-none transition-colors ease-standard duration-standard focus-visible:ring-2 focus-visible:ring-button-focus focus-visible:ring-offset-2 focus-visible:ring-offset-transparent data-disabled:not-data-loading:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
      )}
    >
      {icon && <span aria-hidden="true" className="inline-flex shrink-0">{icon}</span>}
      {loading && size === "icon" ? <span className="sr-only">{children}</span> : children}
    </BaseButton>
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ButtonProps, "variant" | "size">;
