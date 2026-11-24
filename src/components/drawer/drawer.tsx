import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import type { Part, Styling } from "../../part";
import { Button, type ButtonLook } from "../button/button";

type Side = "right" | "left";

const widthClasses = { md: "max-w-md", lg: "max-w-lg" } as const;

const sideClasses = {
  right: {
    viewport: "justify-end",
    popup:
      "border-l translate-x-(--drawer-swipe-movement-x) data-ending-style:translate-x-full data-starting-style:translate-x-full",
  },
  left: {
    viewport: "justify-start",
    popup:
      "border-r translate-x-(--drawer-swipe-movement-x) data-ending-style:-translate-x-full data-starting-style:-translate-x-full",
  },
} as const;

const SideContext = createContext<Side>("right");

function Root({ side = "right", ...props }: Omit<BaseDrawer.Root.Props, "swipeDirection"> & { side?: Side }) {
  return (
    <SideContext.Provider value={side}>
      <BaseDrawer.Root {...props} swipeDirection={side} />
    </SideContext.Provider>
  );
}

function Trigger({ variant, size, className, ...props }: Part<BaseDrawer.Trigger.Props> & ButtonLook) {
  return <BaseDrawer.Trigger {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

function Content({
  size = "md",
  className,
  children,
  ...props
}: Part<BaseDrawer.Popup.Props> & { size?: keyof typeof widthClasses; children?: ReactNode }) {
  const side = useContext(SideContext);
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="fixed inset-0 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDrawer.Viewport className={cx("fixed inset-0 flex items-stretch", sideClasses[side].viewport)}>
        <BaseDrawer.Popup
          {...props}
          className={cx(
            "h-full w-full overflow-y-auto overscroll-contain border-line bg-surface text-ink shadow-overlay outline-none transition data-swiping:transition-none",
            widthClasses[size],
            sideClasses[side].popup,
            className,
          )}
        >
          <BaseDrawer.Content className="flex min-h-full flex-col gap-4 p-6">{children}</BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

function Title({ className, ...props }: Part<BaseDrawer.Title.Props>) {
  return <BaseDrawer.Title {...props} className={cx("text-lg font-semibold text-ink", className)} />;
}

function Description({ className, ...props }: Part<BaseDrawer.Description.Props>) {
  return <BaseDrawer.Description {...props} className={cx("text-md text-ink-muted", className)} />;
}

/** Sticks to the bottom of the drawer. */
function Footer({ children, className }: { children: ReactNode } & Styling) {
  return <div className={cx("mt-auto flex justify-end gap-2 border-t border-line pt-4", className)}>{children}</div>;
}

function Close({ variant, size, className, ...props }: Part<BaseDrawer.Close.Props> & ButtonLook) {
  return <BaseDrawer.Close {...props} render={<Button variant={variant} size={size} className={className} />} />;
}

export const Drawer = Object.freeze({ Root, Trigger, Content, Title, Description, Footer, Close });
