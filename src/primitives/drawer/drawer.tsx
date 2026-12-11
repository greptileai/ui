"use client";

import { Drawer as BaseDrawer } from "@base-ui/react/drawer";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";
import { ScrollArea } from "../scroll-area/scroll-area";

type Side = "right" | "left";

const widthClasses = { sm: "max-w-sm", md: "max-w-md", lg: "max-w-xl" } as const;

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

export type RootProps = Omit<BaseDrawer.Root.Props, "swipeDirection"> & {
  /**
   * The edge the drawer slides in from, and the way it's swiped closed.
   * @default "right"
   */
  side?: Side;
};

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
export function Root({ side = "right", ...props }: RootProps) {
  return (
    <SideContext.Provider value={side}>
      <BaseDrawer.Root {...strip(props)} swipeDirection={side} />
    </SideContext.Provider>
  );
}

export type TriggerProps = Part<BaseDrawer.Trigger.Props, "onClick"> & ButtonLook;

export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseDrawer.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type ContentProps = Part<BaseDrawer.Popup.Props> & {
  /**
   * The panel's maximum width: `sm` 384px, `md` 448px, `lg` 576px. It never gets wider than the screen.
   * @default "md"
   */
  size?: keyof typeof widthClasses;
  children?: ReactNode;
};

export function Content({ size = "md", children, ...props }: ContentProps) {
  const side = useContext(SideContext);
  return (
    <BaseDrawer.Portal>
      <BaseDrawer.Backdrop className="fixed inset-0 bg-scrim scrim-blur transition-opacity ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0" />
      <BaseDrawer.Viewport className={cx("fixed inset-0 flex items-stretch", sideClasses[side].viewport)}>
        <BaseDrawer.Popup
          {...strip(props)}
          className={cx(
            "flex h-full w-full flex-col overflow-hidden border-line bg-surface text-ink shadow-overlay outline-none transition ease-standard duration-standard data-swiping:transition-none",
            widthClasses[size],
            sideClasses[side].popup,
          )}
        >
          <ScrollArea>
            <BaseDrawer.Content className="flex min-h-full flex-col gap-3 p-4">{children}</BaseDrawer.Content>
          </ScrollArea>
        </BaseDrawer.Popup>
      </BaseDrawer.Viewport>
    </BaseDrawer.Portal>
  );
}

export type HeaderProps = { children: ReactNode };

/** Holds the Title and the Description under it, 4px apart. Put it first in Content. */
export function Header({ children }: HeaderProps) {
  return <div className="flex flex-col gap-1">{children}</div>;
}

export type TitleProps = Part<BaseDrawer.Title.Props>;

export function Title(props: TitleProps) {
  return <BaseDrawer.Title {...strip(props)} className="text-title font-medium text-ink" />;
}

export type DescriptionProps = Part<BaseDrawer.Description.Props>;

/** A sentence or two under the Title. Put both in a Header. */
export function Description(props: DescriptionProps) {
  return <BaseDrawer.Description {...strip(props)} className="text-body text-ink-muted" />;
}

export type FooterProps = { children: ReactNode };

/** Sticks to the bottom of the drawer. */
export function Footer({ children }: FooterProps) {
  return <div className="mt-auto flex justify-end gap-2 border-t border-line pt-4">{children}</div>;
}

export type CloseProps = Part<BaseDrawer.Close.Props, "onClick"> & ButtonLook;

export function Close({ variant, size, ...props }: CloseProps) {
  return <BaseDrawer.Close {...strip(props)} render={<Button variant={variant} size={size} />} />;
}
