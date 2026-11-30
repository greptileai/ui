"use client";

import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const controlClasses = {
  base: "w-full rounded-lg border border-line bg-surface px-3 text-ink outline-none transition-colors ease-standard duration-standard placeholder:text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger",
  textarea: "resize-y",
} as const;

const sizeClasses = {
  compact: "h-6 text-micro",
  sm: "h-7 text-caption",
  md: "h-8 text-body",
  lg: "h-10 text-body",
} as const;

/** Heights are minimums: `rows` sets the height, and the size keeps one row as tall as the Input of that size. */
const textareaSizeClasses = {
  sm: "min-h-7 py-1 text-caption",
  md: "min-h-8 py-1 text-body",
  lg: "min-h-10 py-2 text-body",
} as const;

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
 * A labelled text control, single-line (Input, or SearchInput for a search) or multi-line (Textarea), with an optional description and a validation error. It's the only way to get a text input: never render a bare <input> or <textarea>.
 *
 * Use when:
 * - any value people type: a name, email address, URL, search term, or comment
 * - showing why a value was rejected, next to the control that holds it
 * - giving a Select, Checkbox, or Switch a description or a validation error: put it inside Field.Root
 * - a setting with a title and description beside its Switch or Select: `orientation="horizontal"`, with the label,
 *   description and error in Field.Content, so the title labels the control
 * - searching: use SearchInput, which adds a magnifying glass and can say that results are loading
 *
 * Don't use when:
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

export type SearchInputProps = Omit<Part<BaseInput.Props, "onChange" | "onBlur" | "onKeyDown">, "type" | "size"> & {
  /**
   * The control's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. Next to a Button, use the Button's size.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * Whether results are loading. Shows `loadingLabel` under the control and announces it to screen readers.
   * @default false
   */
  loading?: boolean;
  /**
   * The message shown while `loading`, such as "Searching tasks…".
   * @default "Searching…"
   */
  loadingLabel?: string;
};

/** A single-line control for a search term, with a magnifying glass. */
export function SearchInput({
  size = "md",
  loading = false,
  loadingLabel = "Searching…",
  "aria-busy": ariaBusy,
  ...props
}: SearchInputProps) {
  return (
    <>
      <div className="relative">
        <BaseInput
          {...strip(props)}
          type="search"
          aria-busy={loading || ariaBusy}
          className={cx(controlClasses.base, sizeClasses[size], "peer ps-8")}
        />
        <MagnifyingGlassIcon
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 start-3 my-auto size-4 text-ink-muted peer-data-disabled:opacity-50"
        />
      </div>
      <output className={loading ? "flex items-center gap-2 text-micro text-ink-muted" : "sr-only"}>
        {loading && (
          <>
            <span aria-hidden="true" className="size-1 shrink-0 rounded-full bg-info" />
            {loadingLabel}
          </>
        )}
      </output>
    </>
  );
}

export type TextareaProps = Omit<Part<BaseField.Control.Props, "onChange" | "onBlur" | "onKeyDown">, "size"> & {
  /**
   * How many lines of text it shows before scrolling. People can drag it taller.
   * @default 3
   */
  rows?: number;
  /**
   * The text size and the smallest height: `sm` 28px, `md` 32px, `lg` 40px, so with `rows={1}` it lines up with the Input and Button of that size. There's no `compact`: 11px text and its padding need more than 24px.
   * @default "md"
   */
  size?: keyof typeof textareaSizeClasses;
};

/** A multi-line text control. */
export function Textarea({ rows = 3, size = "md", ...props }: TextareaProps) {
  return (
    <BaseField.Control
      {...strip(props)}
      render={<textarea rows={rows} />}
      className={cx(controlClasses.base, controlClasses.textarea, textareaSizeClasses[size])}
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
