"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

type Side = "right" | "left";

const widthClasses = { md: "max-w-md", lg: "max-w-xl" } as const;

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

/**
 * A panel that slides in from the left or right edge for details or a secondary task, keeping the page in context.
 *
 * Use when:
 * - viewing or editing the details of an item picked from a list
 * - filters or settings that apply to the current page
 *
 * Don't use when:
 * - a short task that should block the page: use Dialog
 * - confirming a destructive action: use ConfirmDialog
 *
 * @kind overlay
 */
export function Root({ side = "right", ...props }: Omit<BaseDrawer.Root.Props, "swipeDirection"> & { side?: Side }) {
  return (
    <SideContext.Provider value={side}>
      <BaseDrawer.Root {...strip(props)} swipeDirection={side} />
    </SideContext.Provider>
  );
}

export function Trigger({ variant, size, ...props }: Part<BaseDrawer.Trigger.Props> & ButtonLook) {
  return <BaseDrawer.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export function Content({
  size = "md",
  children,
  ...props
}: Part<BaseDrawer.Popup.Props> & { size?: keyof typeof widthClasses; children?: ReactNode }) {
  const side = useContext(SideContext);
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="fixed inset-0 bg-scrim transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDrawer.Viewport className={cx("fixed inset-0 flex items-stretch", sideClasses[side].viewport)}>
        <BaseDrawer.Popup
          {...strip(props)}
          className={cx(
            "h-full w-full overflow-y-auto overscroll-contain border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-swiping:transition-none",
            widthClasses[size],
            sideClasses[side].popup,
          )}
        >
          <BaseDrawer.Content className="flex min-h-full flex-col gap-4 p-6">{children}</BaseDrawer.Content>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

export function Title(props: Part<BaseDrawer.Title.Props>) {
  return <BaseDrawer.Title {...strip(props)} className="text-title font-semibold text-ink" />;
}

export function Description(props: Part<BaseDrawer.Description.Props>) {
  return <BaseDrawer.Description {...strip(props)} className="text-body text-ink-muted" />;
}

/** Sticks to the bottom of the drawer. */
export function Footer({ children }: { children: ReactNode }) {
  return <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">{children}</div>;
}

export function Close({ variant, size, ...props }: Part<BaseDrawer.Close.Props> & ButtonLook) {
  return <BaseDrawer.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
