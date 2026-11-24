import { Popover as BasePopover } from "@base-ui/react/popover";
import { cx } from "../../cx";
import type { Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

function Root(props: BasePopover.Root.Props) {
  return <BasePopover.Root {...props} />;
}

function Trigger({ variant, size, className, ...props }: Part<BasePopover.Trigger.Props> & ButtonLook) {
  return <BasePopover.Trigger {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

/** The panel. Opens below the trigger, centered on it, and flips or shifts to stay on screen. */
function Content({
  side = "bottom",
  align = "center",
  className,
  ...props
}: Part<BasePopover.Popup.Props> & Pick<BasePopover.Positioner.Props, "side" | "align">) {
  return (
    <BasePopover.Portal>
      {/* sideOffset is pixels: Base UI takes a number, so this mirrors the space-2 token. */}
      <BasePopover.Positioner side={side} align={align} sideOffset={8} className="max-w-(--available-width)">
        <BasePopover.Popup
          {...props}
          className={cx(
            "flex max-h-(--available-height) max-w-sm origin-(--transform-origin) flex-col gap-2 overflow-y-auto rounded-lg border border-line bg-surface p-4 text-ink shadow-overlay outline-none transition data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
            className,
          )}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  );
}

function Title({ className, ...props }: Part<BasePopover.Title.Props>) {
  return <BasePopover.Title {...props} className={cx("text-md font-semibold text-ink", className)} />;
}

function Description({ className, ...props }: Part<BasePopover.Description.Props>) {
  return <BasePopover.Description {...props} className={cx("text-md text-ink-muted", className)} />;
}

function Close({ variant, size, className, ...props }: Part<BasePopover.Close.Props> & ButtonLook) {
  return <BasePopover.Close {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

export const Popover = Object.freeze({ Root, Trigger, Content, Title, Description, Close });
