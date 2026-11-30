"use client";

/*
 * The text controls Field, InputGroup and Combobox render, kept in one place so that an InputGroup holding only an Input
 * or a Textarea, and Combobox's Input, look exactly like Field.Input or Field.Textarea. Field draws the box on the control itself; InputGroup draws
 * the same box on its Root, around the control and its addons, and reads the control's state to show focus, invalid
 * and disabled.
 */

import { Combobox as BaseCombobox } from "@base-ui/react/combobox";
import { Field as BaseField } from "@base-ui/react/field";
import { Input as BaseInput } from "@base-ui/react/input";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

/** The box: Field's Input and Textarea draw it on themselves, InputGroup.Root around its control and addons. */
const boxClasses = "rounded-lg border border-line bg-surface text-ink transition-colors ease-standard duration-standard";

/** The text inside the box. */
const textClasses = "px-3 outline-none placeholder:text-ink-muted";

/** The box's states on a control that draws the box itself. */
const controlStateClasses =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50 data-invalid:border-danger data-invalid:focus-visible:outline-danger";

/**
 * The same states on InputGroup.Root, read from the control inside it. Base UI sets `data-invalid` on the control; the
 * control sets `data-control-disabled` itself, because a Button in an addon carries `data-disabled` too, such as a Send
 * button while the draft is blank, and that mustn't dim the whole group. Focus is the ring in GroupRoot.
 */
const groupStateClasses = "has-data-invalid:border-danger has-data-control-disabled:opacity-50";

/**
 * The focus outline around InputGroup.Root, drawn by a box laid over the Root's border. It follows the control as a
 * `peer`, so it shows while the text control has focus and not while a Button in an addon has, which shows its own.
 */
const ringClasses =
  "pointer-events-none absolute -inset-px rounded-lg transition-colors ease-standard duration-standard peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-solid peer-focus-visible:outline-focus peer-data-invalid:peer-focus-visible:outline-danger";

/** Field.Input's heights, which Combobox.Input shares. InputGroup.Input has them too, so the browser centers its text the same way. */
const inputSizeClasses = {
  compact: "h-6 text-micro",
  sm: "h-7 text-caption",
  md: "h-8 text-body",
  lg: "h-10 text-body",
} as const;

/** InputGroup.Root's heights are minimums: it grows to fit block addons. */
const groupSizeClasses = {
  compact: "min-h-6 text-micro",
  sm: "min-h-7 text-caption",
  md: "min-h-8 text-body",
  lg: "min-h-10 text-body",
} as const;

/** Heights are minimums: `rows` sets the height, and the size keeps one row as tall as the Input of that size. */
const textareaSizeClasses = {
  sm: "min-h-7 py-1 text-caption",
  md: "min-h-8 py-1 text-body",
  lg: "min-h-10 py-2 text-body",
} as const;

/**
 * A Textarea in an InputGroup takes its text size from the Root and its smallest height from the Root's border, so it
 * keeps only the padding. A `compact` group's Textarea is `sm`, as Field.Textarea has no `compact`.
 */
const groupTextareaSizeClasses = {
  compact: "py-1 text-caption",
  sm: "py-1",
  md: "py-1",
  lg: "py-2",
} as const;

/**
 * A text control in an InputGroup: no box of its own, and a smaller gap on a side with an addon. Addons mark themselves
 * with `data-addon-start`, `data-addon-end` or `data-addon-block`; a block addon takes a row of its own, and a Textarea stops
 * resizing, which would leave its handle above the addon.
 *
 * The Input is as tall as Field.Input, with a clear border top and bottom laid over the Root's, so its text sits on
 * exactly the same pixel: the browser centers an input's text differently when its height comes from stretching.
 */
const groupControlClasses = {
  input:
    "peer -my-px min-w-0 flex-1 border-y border-transparent group-has-data-addon-start/input-group:ps-2 group-has-data-addon-end/input-group:pe-2 group-has-data-addon-block/input-group:my-0",
  textarea:
    "peer min-w-0 flex-1 resize-y group-has-data-addon-start/input-group:ps-2 group-has-data-addon-end/input-group:pe-2 group-has-data-addon-block/input-group:resize-none",
} as const;

export type InputSize = keyof typeof inputSizeClasses;
export type TextareaSize = keyof typeof textareaSizeClasses;

export type TextInputProps = Omit<Part<BaseInput.Props, "onChange" | "onBlur" | "onKeyDown">, "size">;
/** A combobox reports typing through its Root's `onInputValueChange`, and Base UI owns its keys, so only `onBlur` passes. */
export type ComboboxInputProps = Omit<Part<BaseCombobox.Input.Props, "onBlur">, "size">;
export type TextareaControlProps = Omit<Part<BaseField.Control.Props, "onChange" | "onBlur" | "onKeyDown">, "size"> & {
  rows: number;
};

const GroupSizeContext = createContext<InputSize>("md");

/** Field.Input: a single-line control that draws its own box. */
export function BoxedInput({ size, ...props }: TextInputProps & { size: InputSize }) {
  return <BaseInput {...strip(props)} className={cx("w-full", boxClasses, textClasses, controlStateClasses, inputSizeClasses[size])} />;
}

/** Combobox.Input: the same box as Field.Input, on the input that filters a Combobox's list. */
export function BoxedComboboxInput({ size, ...props }: ComboboxInputProps & { size: InputSize }) {
  return (
    <BaseCombobox.Input
      {...strip(props)}
      className={cx("w-full", boxClasses, textClasses, controlStateClasses, inputSizeClasses[size])}
    />
  );
}

/** Field.Textarea: a multi-line control that draws its own box. */
export function BoxedTextarea({ rows, size, ...props }: TextareaControlProps & { size: TextareaSize }) {
  return (
    <BaseField.Control
      {...strip(props)}
      render={<textarea rows={rows} />}
      className={cx("w-full resize-y", boxClasses, textClasses, controlStateClasses, textareaSizeClasses[size])}
    />
  );
}

/** InputGroup.Root: the box, around one text control and its addons. */
export function GroupRoot({ size, children }: { size: InputSize; children: ReactNode }) {
  return (
    <GroupSizeContext.Provider value={size}>
      <div
        className={cx(
          "group/input-group relative flex w-full min-w-0 flex-wrap items-stretch",
          boxClasses,
          groupStateClasses,
          groupSizeClasses[size],
        )}
      >
        {children}
        <span aria-hidden="true" className={ringClasses} />
      </div>
    </GroupSizeContext.Provider>
  );
}

/** InputGroup.Input: a single-line control inside the group's box. */
export function GroupInput(props: TextInputProps) {
  const size = useContext(GroupSizeContext);
  return (
    <BaseInput
      {...strip(props)}
      render={(inputProps, state) => <input {...inputProps} data-control-disabled={state.disabled ? "" : undefined} />}
      className={cx(textClasses, groupControlClasses.input, inputSizeClasses[size])}
    />
  );
}

/** InputGroup.Textarea: a multi-line control inside the group's box. */
export function GroupTextarea({ rows, ...props }: TextareaControlProps) {
  const size = useContext(GroupSizeContext);
  return (
    <BaseField.Control
      {...strip(props)}
      render={(textareaProps, state) => (
        <textarea {...textareaProps} rows={rows} data-control-disabled={state.disabled ? "" : undefined} />
      )}
      className={cx(textClasses, groupControlClasses.textarea, groupTextareaSizeClasses[size])}
    />
  );
}
