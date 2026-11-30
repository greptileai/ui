import type { DOMAttributes } from "react";

type Blocked = "className" | "style" | "render";

/** Base UI sets these itself. Passed in, they'd change what a part is, how people reach it, or what's inside it. */
type Behavior =
  | "role"
  | "tabIndex"
  | "title"
  | "hidden"
  | "inert"
  | "autoFocus"
  | "contentEditable"
  | "draggable"
  | "dangerouslySetInnerHTML";

/** DOM event handlers such as `onClick`. Base UI's own, such as `onOpenChange` and `onValueChange`, aren't DOM attributes. */
export type DomHandler = Exclude<keyof DOMAttributes<Element>, "children" | "dangerouslySetInnerHTML">;

type Refused<Handlers extends DomHandler> = Blocked | Behavior | Exclude<DomHandler, Handlers>;

/**
 * A styled part's props: its Base UI props without the styling hooks, `render`, the attributes in `Behavior`, and every
 * DOM event handler except the ones the part names: `Part<BaseButton.Props, "onClick">`. Refused props are `never`
 * rather than left out, so they fail when spread in from a wider type too, such as a wrapper's `ComponentProps<"h2">`.
 */
export type Part<T, Handlers extends DomHandler = never> = Omit<T, Refused<Handlers>> & {
  [K in Refused<Handlers>]?: never;
};

/**
 * Drops `className`, `style`, `render` and `dangerouslySetInnerHTML` even when a cast gets them past the types. Handlers
 * and the other refused attributes stay type-only: Base UI passes them to a part it renders through `render`, such as
 * a Trigger's Button, so removing them here would break it.
 */
export function strip<T extends object>(props: T): Omit<T, Blocked | "dangerouslySetInnerHTML"> {
  const {
    className: _className,
    style: _style,
    render: _render,
    dangerouslySetInnerHTML: _html,
    ...rest
  } = props as T & Partial<Record<Blocked | "dangerouslySetInnerHTML", unknown>>;
  return rest;
}
