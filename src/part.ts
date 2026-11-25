/**
 * The styling policy: components take no `className` and no `style`. Appearance changes only through props
 * such as `variant`, `size`, and `tone`. Each part sets its own `className` after spreading its props, so one
 * passed around the types is ignored.
 */
export type Styling = { className?: never; style?: never };

/** Props for a styled Base UI part: its own props minus styling hooks and `render`, plus the policy above. */
export type Part<T> = Omit<T, "className" | "style" | "render"> & Styling;

type Smuggled = "className" | "style" | "render";

/**
 * A part's props without `className`, `style` and `render`. The types already forbid them, but a cast spread
 * (`{...({ style } as object)}`) gets them past the types, and Base UI would apply them. Every part spreads its props
 * through this: `<BaseDialog.Popup {...strip(props)} className="..." />`.
 */
export function strip<T extends object>(props: T): Omit<T, Smuggled> {
  const { className: _className, style: _style, render: _render, ...rest } = props as T & Partial<Record<Smuggled, unknown>>;
  return rest;
}
