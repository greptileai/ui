import { Button as BaseButton } from "@base-ui/react/button";
import { cx } from "../../cx";
import type { Styling } from "../../part";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover active:not-data-disabled:bg-primary-hover",
  secondary:
    "bg-surface-muted text-ink hover:not-data-disabled:bg-surface-pressed active:not-data-disabled:bg-surface-pressed",
  danger: "bg-danger-subtle text-danger hover:not-data-disabled:text-danger-hover active:not-data-disabled:text-danger-hover",
  ghost: "text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
} as const;

const sizeClasses = {
  sm: "min-h-7 px-2 py-1 text-sm",
  md: "min-h-8 px-3 py-1 text-md",
  icon: "size-7 p-0",
} as const;

export type ButtonProps = Omit<BaseButton.Props, "className" | "style"> &
  Styling & {
    variant?: keyof typeof variantClasses;
    size?: keyof typeof sizeClasses;
    loading?: boolean;
  };

export function Button({
  variant = "secondary",
  size = "md",
  loading = false,
  disabled,
  focusableWhenDisabled,
  "aria-busy": ariaBusy,
  className,
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading && !disabled)}
      aria-busy={loading || ariaBusy}
      className={cx(
        "inline-flex max-w-full items-center justify-center gap-2 rounded-md text-center font-sans font-medium wrap-anywhere select-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus data-disabled:not-aria-busy:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
    />
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ButtonProps, "variant" | "size" | "className">;
