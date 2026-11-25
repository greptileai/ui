"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { createContext, useContext } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const controlClasses = {
  base: "w-full rounded-field border border-field-line bg-field-surface px-3 text-field-ink transition-colors ease-standard duration-standard placeholder:text-field-muted focus:border-field-focus focus:outline-hidden data-disabled:opacity-40 data-invalid:border-field-error data-invalid:focus:inset-ring-1 data-invalid:focus:inset-ring-field-focus",
  textarea: "resize-y py-2 text-field-value",
} as const;

const controlSizeClasses = {
  compact: "min-h-control-compact text-control-compact",
  sm: "min-h-7 text-caption",
  md: "min-h-8 text-field-value",
  lg: "min-h-10 text-field-value",
} as const;

type ControlSize = keyof typeof controlSizeClasses;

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
      <BaseField.Root {...strip(props)} invalid={invalid} className="field-text-layout flex flex-col gap-1" />
    </InvalidContext.Provider>
  );
}

export type LabelProps = Part<BaseField.Label.Props>;

export function Label(props: LabelProps) {
  return <BaseField.Label {...strip(props)} data-field-label="" className="text-body font-medium text-ink data-disabled:opacity-50" />;
}

export type InputProps = Part<BaseInput.Props>;

/** A single-line text control. */
export function Input({ controlSize = "md", ...props }: InputProps & { controlSize?: ControlSize }) {
  return <BaseInput {...strip(props)} data-field-text="" className={cx(controlClasses.base, controlSizeClasses[controlSize], "py-1")} />;
}

export type TextareaProps = Part<BaseField.Control.Props> & {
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
      data-field-text=""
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
  return <BaseField.Error {...strip(props)} match={match ?? (invalid || undefined)} data-field-error="" className="text-caption text-danger" />;
}

export { ErrorMessage as Error };
