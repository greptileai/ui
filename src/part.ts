/**
 * The styling policy: components take no `className` and no `style`. Appearance changes only through props
 * such as `variant`, `size`, and `tone`. Each part sets its own `className` after spreading its props, so one
 * passed around the types is ignored.
 */
export type Styling = { className?: never; style?: never };

/** Props for a styled Base UI part: its own props minus styling hooks and `render`, plus the policy above. */
export type Part<T> = Omit<T, "className" | "style" | "render"> & Styling;
