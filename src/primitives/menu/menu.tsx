import { Menu as BaseMenu } from "@base-ui/react/menu";
import { cx } from "../../cx";
import type { Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

const toneClasses = {
  default: "text-ink",
  danger: "text-danger",
} as const;

function Root(props: BaseMenu.Root.Props) {
  return <BaseMenu.Root {...props} />;
}

function Trigger({ variant, size, className, ...props }: Part<BaseMenu.Trigger.Props> & ButtonLook) {
  return <BaseMenu.Trigger {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

/** The list. Opens below the trigger, lined up with its start edge; use `align="end"` for a trigger at the end of a row. */
function Content({
  side = "bottom",
  align = "start",
  className,
  ...props
}: Part<BaseMenu.Popup.Props> & Pick<BaseMenu.Positioner.Props, "side" | "align">) {
  return (
    <BaseMenu.Portal>
      {/* sideOffset is pixels: Base UI takes a number, so this mirrors the space-1 token. */}
      <BaseMenu.Positioner side={side} align={align} sideOffset={4}>
        <BaseMenu.Popup
          {...props}
          className={cx(
            "max-h-(--available-height) max-w-xs min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-md border border-line bg-surface p-1 text-ink shadow-overlay outline-none transition data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            className,
          )}
        />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

/** One action. Runs `onClick` and closes the menu. A `danger` item that destroys data should open a ConfirmDialog, not act directly. */
function Item({ tone = "default", className, ...props }: Part<BaseMenu.Item.Props> & { tone?: keyof typeof toneClasses }) {
  return (
    <BaseMenu.Item
      {...props}
      className={cx(
        "flex min-h-8 cursor-default items-center gap-2 rounded-sm px-2 py-1 text-md outline-none select-none data-disabled:opacity-50 data-highlighted:bg-surface-muted",
        toneClasses[tone],
        className,
      )}
    />
  );
}

function Separator({ className, ...props }: Part<BaseMenu.Separator.Props>) {
  return <BaseMenu.Separator {...props} className={cx("my-1 h-px bg-line", className)} />;
}

function Group({ className, ...props }: Part<BaseMenu.Group.Props>) {
  return <BaseMenu.Group {...props} className={cx("flex flex-col", className)} />;
}

/** Names a Group. Put it first inside the Group it labels. */
function GroupLabel({ className, ...props }: Part<BaseMenu.GroupLabel.Props>) {
  return (
    <BaseMenu.GroupLabel
      {...props}
      className={cx("px-2 py-1 text-sm font-medium text-ink-muted select-none", className)}
    />
  );
}

export const Menu = Object.freeze({ Root, Trigger, Content, Item, Separator, Group, GroupLabel });
