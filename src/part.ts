type Blocked = "className" | "style" | "render";

export type Part<T> = Omit<T, Blocked> & { className?: never; style?: never };

export function strip<T extends object>(props: T): Omit<T, Blocked> {
  const { className: _className, style: _style, render: _render, ...rest } = props as T & Partial<Record<Blocked, unknown>>;
  return rest;
}
