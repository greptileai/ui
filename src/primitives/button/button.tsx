"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { cx } from "../../cx";
import type { Styling } from "../../part";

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

export type ButtonProps = Omit<BaseButton.Props, "className" | "style"> &
  Styling & {
    variant?: keyof typeof variantClasses;
    size?: keyof typeof sizeClasses;
  };

export function Button({ variant = "secondary", size = "md", ...props }: ButtonProps) {
  return (
    <BaseButton
      {...props}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-md font-medium whitespace-nowrap outline-none select-none transition-colors ease-standard duration-standard focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
      )}
    />
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ButtonProps, "variant" | "size">;
