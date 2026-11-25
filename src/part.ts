type Blocked = "className" | "style" | "render";

/**
 * Props for a styled Base UI part. Components take no `className`, `style` or `render`: appearance changes only through
 * props such as `variant`, `size` and `tone`.
 */
export type Part<T> = Omit<T, Blocked> & { className?: never; style?: never };

/**
 * Drops `className`, `style` and `render` before props reach Base UI. The types already forbid them, but a cast spread
 * (`{...({ style } as object)}`) gets them past the types. Every part spreads its props through this:
 * `<BaseDialog.Popup {...strip(props)} className="..." />`.
 */
export function strip<T extends object>(props: T): Omit<T, Blocked> {
  const { className: _className, style: _style, render: _render, ...rest } = props as T & Partial<Record<Blocked, unknown>>;
  return rest;
}
