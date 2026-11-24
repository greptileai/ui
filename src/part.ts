/**
 * The styling policy for every part. This build forbids `className` and `style`:
 * appearance changes only through props such as `variant`, `size`, and `tone`.
 */
export type Styling = { className?: never; style?: never };

/** Props for a styled Base UI part: its own props minus styling hooks and `render`, plus the policy above. */
export type Part<T> = Omit<T, "className" | "style" | "render"> & Styling;
