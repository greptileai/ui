"use client";

import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip } from "../../part";
import { GroupInput, GroupRoot, GroupTextarea, type InputSize, type TextareaControlProps, type TextInputProps } from "../field/text-control";

export type RootProps = {
  /** One Input or Textarea, and the Addons around it, in the order they appear. */
  children: ReactNode;
  /**
   * The box's height and text size: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px, as Field.Input's. Block addons
   * make it taller. A Button in an Addon is smaller than the box: `icon` or `compact` in an `sm` or `md` box, up to
   * `md` in an `lg` one.
   * @default "md"
   */
  size?: InputSize;
};

/**
 * A text box with icons, buttons or text inside it, around one Input or Textarea. On its own its Input looks exactly
 * like Field.Input, and its Textarea like Field.Textarea. Inside Field.Root, the field's label, description, error,
 * `disabled` and `invalid` reach its Input or Textarea as they would Field's.
 *
 * Use when:
 * - an icon inside the box, such as a magnifying glass in a search box
 * - fixed text before or after the value, such as https:// or USD
 * - a button inside the box, such as showing a password, clearing a search or copying a value
 * - a message box with a row of controls and a Send button under the text: a Textarea with an Addon at `block-end`
 *
 * Don't use when:
 * - a plain text box with nothing inside it: use Field
 * - a button beside the box rather than inside it, such as Invite next to an email address: use Button
 * - picking one value from a fixed list of options: use Select
 *
 * @kind input
 */
export function Root({ size = "md", children }: RootProps) {
  return <GroupRoot size={size}>{children}</GroupRoot>;
}

export type InputProps = TextInputProps;

/** A single-line text control, without a box of its own. Its height and text size come from Root. */
export function Input(props: InputProps) {
  return <GroupInput {...strip(props)} />;
}

export type TextareaProps = Omit<TextareaControlProps, "rows"> & {
  /**
   * How many lines of text it shows before scrolling. People can drag it taller, unless a block Addon sits under or
   * above it.
   * @default 3
   */
  rows?: number;
};

/** A multi-line text control, without a box of its own. Its text size comes from Root. */
export function Textarea({ rows = 3, ...props }: TextareaProps) {
  return <GroupTextarea {...strip(props)} rows={rows} />;
}

/**
 * An Addon holding a Button sits closer to the edge, about as far as the Button is from the top and bottom. `enabled`
 * and `disabled` match only form controls, so `has-enabled` or `has-disabled` means the Addon holds a button.
 */
const alignClasses = {
  "inline-start": "ps-3 has-enabled:ps-1 has-disabled:ps-1",
  "inline-end": "pe-3 has-enabled:pe-1 has-disabled:pe-1",
  "block-start": "px-3 pt-2 has-enabled:px-2 has-disabled:px-2",
  "block-end": "px-3 pb-2 has-enabled:px-2 has-disabled:px-2",
} as const;

export type AddonProps = {
  /** An icon, text such as https://, or Buttons. Icons are decorative: give them `aria-hidden`. */
  children: ReactNode;
  /**
   * `inline-start` and `inline-end` sit before and after the text on its line. `block-start` and `block-end` take a
   * row of their own above or below it, such as the controls and Send button under a message.
   * @default "inline-start"
   */
  align?: keyof typeof alignClasses;
};

/**
 * Something inside the box beside the text: an icon, fixed text, or Buttons. Place it where it appears, in reading
 * order. A block Addon fills a row of its own, so inline Addons stay on the text's row; its `data-addon-*` attribute tells
 * the control to close up beside it.
 */
export function Addon({ align = "inline-start", children }: AddonProps) {
  const block = align === "block-start" || align === "block-end";
  return (
    <div
      data-addon-start={align === "inline-start" ? "" : undefined}
      data-addon-end={align === "inline-end" ? "" : undefined}
      data-addon-block={block ? "" : undefined}
      className={cx("flex shrink-0 items-center gap-2 text-ink-muted", block && "w-full", alignClasses[align])}
    >
      {children}
    </div>
  );
}
