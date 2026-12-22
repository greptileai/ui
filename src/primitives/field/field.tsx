"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { createContext, useContext, type ReactNode } from "react";
import { strip, type Part } from "../../part";
import {
  BoxedInput,
  BoxedTextarea,
  type InputSize,
  type TextareaControlProps,
  type TextareaSize,
  type TextInputProps,
} from "./text-control";

/**
 * Whether the app marked the field invalid with `Root`'s `invalid` prop.
 * Base UI's Error only reacts to built-in validation, so `Error` reads this too.
 */
const InvalidContext = createContext(false);

const orientationClasses = {
  vertical: "flex flex-col gap-2",
  horizontal: "flex flex-wrap items-center gap-x-3 gap-y-2",
} as const;

/** Root's orientation, so Label can size itself: a horizontal field's label reads as the row's title. */
const OrientationContext = createContext<keyof typeof orientationClasses>("vertical");

export type RootProps = Part<BaseField.Root.Props> & {
  /**
   * `vertical` stacks the label, control, description and error. `horizontal` puts a Content (label, description and
   * error) beside the control, as in a list of settings with switches.
   * @default "vertical"
   */
  orientation?: keyof typeof orientationClasses;
};

/**
 * A labelled text control, single-line (Input) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>.
 *
 * Use when:
 * - any value people type: a name, email address, URL, search term, or comment
 * - showing why a value was rejected, next to the control that holds it
 * - giving a Select, Checkbox, Radio, or Switch a description or a validation error: put it inside Field.Root
 * - a setting with a title and description beside its Switch or Select: `orientation="horizontal"`, with the label,
 *   description and error in Field.Content, so the title labels the control
 * - an icon, a button or text inside the text box: put an InputGroup inside Field.Root in place of the Input or Textarea
 * - picking one value from a list too long to scan, by typing to filter it: put a Combobox inside Field.Root in place of
 *   the Input
 *
 * Don't use when:
 * - entering a six-digit numeric verification code: use CodeInput
 * - picking one value from a fixed list of options: use Select
 * - a yes/no choice that's saved when the form is submitted, such as accepting terms: use Checkbox
 * - an on/off setting that takes effect as soon as it's flipped: use Switch
 * - an error about the whole form or page rather than one value, such as a failed save: use Alert
 *
 * @kind input
 */
export function Root({ invalid, orientation = "vertical", ...props }: RootProps) {
  return (
    <InvalidContext.Provider value={invalid === true}>
      <OrientationContext.Provider value={orientation}>
        <BaseField.Root {...strip(props)} invalid={invalid} className={orientationClasses[orientation]} />
      </OrientationContext.Provider>
    </InvalidContext.Provider>
  );
}

export type ContentProps = { children: ReactNode };

/**
 * In a horizontal field, the label, description and error, stacked beside the control. The error goes here, under the
 * description, so it stays with the setting's title rather than wrapping around the control.
 */
export function Content({ children }: ContentProps) {
  return <div className="flex min-w-0 grow basis-2/5 flex-col gap-1">{children}</div>;
}

export type LabelProps = Part<BaseField.Label.Props>;

const labelClasses = {
  vertical: "text-caption font-medium text-ink data-disabled:opacity-50",
  horizontal: "break-words text-body text-ink data-disabled:opacity-50",
} as const;

export function Label(props: LabelProps) {
  return <BaseField.Label {...strip(props)} className={labelClasses[useContext(OrientationContext)]} />;
}

export type InputProps = TextInputProps & {
  /**
   * The control's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. Next to a Button, use the Button's size.
   * @default "md"
   */
  size?: InputSize;
};

/** A single-line text control. */
export function Input({ size = "md", ...props }: InputProps) {
  return <BoxedInput {...strip(props)} size={size} />;
}

export type TextareaProps = Omit<TextareaControlProps, "rows"> & {
  /**
   * How many lines of text it shows before scrolling. People can drag it taller.
   * @default 3
   */
  rows?: number;
  /**
   * The text size and the smallest height: `sm` 28px, `md` 32px, `lg` 40px, so with `rows={1}` it lines up with the Input and Button of that size. There's no `compact`: 11px text and its padding need more than 24px.
   * @default "md"
   */
  size?: TextareaSize;
  /**
   * `outlined` is a bordered box. `plain` has no border, background or padding, for a surface that draws the box
   * itself, such as a message composer's panel around the message and its Send button.
   * @default "outlined"
   */
  variant?: "outlined" | "plain";
};

const plainTextareaClasses =
  "w-full resize-y rounded-sm text-body text-ink outline-none placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50";

/** A multi-line text control. */
export function Textarea({ rows = 3, size = "md", variant = "outlined", ...props }: TextareaProps) {
  if (variant === "plain") {
    return <BaseField.Control {...strip(props)} render={<textarea rows={rows} />} className={plainTextareaClasses} />;
  }
  return <BoxedTextarea {...strip(props)} rows={rows} size={size} />;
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
