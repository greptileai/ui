"use client";

import { OTPField } from "@base-ui/react/otp-field";
import { useId } from "react";
import { cx } from "../../cx";

const slots = [1, 2, 3, 4, 5, 6] as const;

const rowClasses = { sm: "gap-1.5", md: "gap-2", lg: "gap-2.5" } as const;
const slotClasses = {
  sm: "rounded-sm text-title",
  md: "rounded-md text-heading",
  lg: "rounded-lg text-h2",
} as const;

export type CodeInputSize = keyof typeof rowClasses;

export type CodeInputProps = {
  /** Current code, from zero to six digits. */
  value: string;
  /** Called with the new code when a digit changes. */
  onChange: (code: string) => void;
  /** Called when entry or paste completes a code. */
  onComplete?: (code: string) => void;
  /** Scale of the digit text, corners and gaps. @default "md" */
  size?: CodeInputSize;
  /** Field name used for form submission. */
  name?: string;
  /** Marks the code rejected, showing a red border and a brief shake. @default false */
  invalid?: boolean;
  /** Disables the field while submitting. @default false */
  disabled?: boolean;
  /** Accessible name for the field. @default "Verification code" */
  label?: string;
};

/**
 * Six square slots for a numeric verification code, with keyboard navigation, paste and one-time-code autofill.
 *
 * Use when:
 * - entering a six-digit code to verify an email address or sign in
 *
 * Don't use when:
 * - entering general text or codes of other lengths: use Field
 *
 * @kind input
 */
export function CodeInput({
  value,
  onChange,
  onComplete,
  size = "md",
  name,
  invalid = false,
  disabled = false,
  label = "Verification code",
}: CodeInputProps) {
  const id = useId();

  return (
    <>
      <label className="sr-only" htmlFor={id}>{label}</label>
      <OTPField.Root
        id={id}
        aria-label={label}
        length={slots.length}
        name={name}
        value={value}
        disabled={disabled}
        onValueChange={(code) => onChange(code)}
        onValueComplete={(code) => onComplete?.(code)}
        className={cx("grid w-full grid-cols-6", rowClasses[size], invalid && "motion-safe:animate-code-shake")}
      >
        {slots.map((digit) => (
          <OTPField.Input
            key={digit}
            aria-label={digit === 1 ? undefined : `Digit ${digit} of ${slots.length}`}
            aria-invalid={invalid || undefined}
            className={cx(
              "aspect-square w-full min-w-0 border border-transparent bg-surface text-center font-heading font-medium text-ink tabular-nums shadow-raised motion-safe:transition-colors motion-safe:ease-standard motion-safe:duration-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus aria-invalid:border-danger data-disabled:cursor-not-allowed data-disabled:opacity-50 motion-safe:data-filled:animate-code-pop",
              slotClasses[size],
            )}
          />
        ))}
      </OTPField.Root>
    </>
  );
}
