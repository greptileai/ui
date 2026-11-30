"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { createContext, useContext } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const controlClasses = {
  base: "w-full rounded-lg border border-line bg-surface px-3 text-ink outline-none transition-colors ease-standard duration-standard placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger",
  textarea: "resize-y py-2 text-body",
} as const;

const sizeClasses = {
  compact: "h-6 text-micro",
  sm: "h-7 text-caption",
  md: "h-8 text-body",
  lg: "h-10 text-body",
} as const;

/**
 * Whether the app marked the field invalid with `Root`'s `invalid` prop.
 * Base UI's Error only reacts to built-in validation, so `Error` reads this too.
 */
const InvalidContext = createContext(false);

export type RootProps = Part<BaseField.Root.Props>;

/**
 * A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>.
 *
 * Use when:
 * - any value people type: a name, email address, URL, search term, or comment
 * - showing why a value was rejected, next to the control that holds it
 * - giving a Select, Checkbox, or Switch a description or a validation error: put it inside Field.Root
 *
 * Don't use when:
 * - picking one value from a fixed list of options: use Select
 * - a yes/no choice that's saved when the form is submitted, such as accepting terms: use Checkbox
 * - an on/off setting that takes effect as soon as it's flipped: use Switch
 * - an error about the whole form or page rather than one value, such as a failed save: use Alert
 *
 * @kind input
 */
export function Root({ invalid, ...props }: RootProps) {
  return (
    <InvalidContext.Provider value={invalid === true}>
      <BaseField.Root {...strip(props)} invalid={invalid} className="flex flex-col gap-2" />
    </InvalidContext.Provider>
  );
}

export type LabelProps = Part<BaseField.Label.Props>;

export function Label(props: LabelProps) {
  return <BaseField.Label {...strip(props)} className="text-caption font-medium text-ink data-disabled:opacity-50" />;
}

export type InputProps = Omit<Part<BaseInput.Props, "onChange" | "onBlur" | "onKeyDown">, "size"> & {
  /**
   * The control's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. Next to a Button, use the Button's size.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
};

/** A single-line text control. */
export function Input({ size = "md", ...props }: InputProps) {
  return <BaseInput {...strip(props)} className={cx(controlClasses.base, sizeClasses[size])} />;
}

export type TextareaProps = Part<BaseField.Control.Props, "onChange" | "onBlur" | "onKeyDown"> & {
  /**
   * How many lines of text it shows before scrolling. People can drag it taller.
   * @default 3
   */
  rows?: number;
};

/** A multi-line text control. */
export function Textarea({ rows = 3, ...props }: TextareaProps) {
  return (
    <BaseField.Control
      {...strip(props)}
      render={<textarea rows={rows} />}
      className={cx(controlClasses.base, controlClasses.textarea)}
    />
  );
}

export type DescriptionProps = Part<BaseField.Description.Props>;

export function Description(props: DescriptionProps) {
  return <BaseField.Description {...strip(props)} className="text-caption text-ink-muted" />;
}

export type ErrorProps = Omit<Part<BaseField.Error.Props>, "match"> & {
  /** Show only for one kind of built-in validation failure, such as `"valueMissing"`. */
  match?: Exclude<BaseField.Error.Props["match"], boolean>;
};

/** Shown only while the field is invalid: from `Root`'s `invalid` prop, or from built-in validation such as `required`. */
function ErrorMessage({ match, ...props }: ErrorProps) {
  const invalid = useContext(InvalidContext);
  return <BaseField.Error {...strip(props)} match={match ?? (invalid || undefined)} className="text-micro text-danger" />;
}

export { ErrorMessage as Error };
