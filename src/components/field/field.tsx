import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { createContext, useContext } from "react";
import { cx } from "../../cx";
import type { Part } from "../../part";

const controlClasses = {
  base: "w-full rounded-md border border-line bg-surface px-3 text-md text-ink outline-none transition-colors placeholder:text-ink-muted focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:ring-danger",
  input: "h-8",
  textarea: "resize-y py-2",
} as const;

/**
 * Whether the app marked the field invalid with `Root`'s `invalid` prop.
 * Base UI's Error only reacts to built-in validation, so `Error` reads this too.
 */
const InvalidContext = createContext(false);

function Root({ invalid, className, ...props }: Part<BaseField.Root.Props>) {
  return (
    <InvalidContext.Provider value={invalid === true}>
      <BaseField.Root {...props} invalid={invalid} className={cx("flex flex-col gap-1", className)} />
    </InvalidContext.Provider>
  );
}

function Label({ className, ...props }: Part<BaseField.Label.Props>) {
  return <BaseField.Label {...props} className={cx("text-md font-medium text-ink data-disabled:opacity-50", className)} />;
}

/** A single-line text control. */
function Input({ className, ...props }: Part<BaseInput.Props>) {
  return <BaseInput {...props} className={cx(controlClasses.base, controlClasses.input, className)} />;
}

/** A multi-line text control. */
function Textarea({ rows = 3, className, ...props }: Part<BaseField.Control.Props> & { rows?: number }) {
  return (
    <BaseField.Control
      {...props}
      render={<textarea rows={rows} />}
      className={cx(controlClasses.base, controlClasses.textarea, className)}
    />
  );
}

function Description({ className, ...props }: Part<BaseField.Description.Props>) {
  return <BaseField.Description {...props} className={cx("text-sm text-ink-muted", className)} />;
}

type ErrorProps = Omit<Part<BaseField.Error.Props>, "match"> & {
  /** Show only for one kind of built-in validation failure, such as `"valueMissing"`. */
  match?: Exclude<BaseField.Error.Props["match"], boolean>;
};

/** Shown only while the field is invalid: from `Root`'s `invalid` prop, or from built-in validation such as `required`. */
function ErrorMessage({ match, className, ...props }: ErrorProps) {
  const invalid = useContext(InvalidContext);
  return (
    <BaseField.Error {...props} match={match ?? (invalid || undefined)} className={cx("text-sm text-danger", className)} />
  );
}

export const Field = Object.freeze({ Root, Label, Input, Textarea, Description, Error: ErrorMessage });
