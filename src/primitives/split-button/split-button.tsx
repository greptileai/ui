"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import { Menu as BaseMenu } from "@base-ui/react/menu";
import { CaretDownIcon } from "@phosphor-icons/react/ssr";
import { createContext, useContext, type ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import * as Menu from "../menu/menu";

const segmentClasses =
  "relative inline-flex items-center justify-center py-1 font-medium outline-none select-none transition-colors ease-standard duration-standard focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus data-disabled:opacity-50";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover active:not-data-disabled:bg-primary-hover",
  secondary: "bg-surface-muted text-ink hover:not-data-disabled:bg-surface-pressed active:not-data-disabled:bg-surface-pressed",
  outline: "bg-surface text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
} as const;

const triggerVariantClasses = {
  primary: "border-s border-on-primary/20 data-popup-open:bg-primary-hover",
  secondary: "border-s border-ink/20 data-popup-open:bg-surface-pressed",
  outline: "border border-line data-popup-open:bg-surface-muted",
} as const;

const sizeClasses = {
  compact: "min-h-6 text-micro",
  sm: "min-h-7 text-caption",
  md: "min-h-8 text-body",
  lg: "min-h-10 text-body",
} as const;

const actionPaddingClasses = { compact: "px-2", sm: "px-2", md: "px-3", lg: "px-4" } as const;
const triggerWidthClasses = { compact: "min-w-6", sm: "min-w-7", md: "min-w-8", lg: "min-w-10" } as const;

type Variant = keyof typeof variantClasses;
type Size = keyof typeof sizeClasses;

const SplitContext = createContext<{ variant: Variant; size: Size; disabled: boolean }>({
  variant: "secondary",
  size: "md",
  disabled: false,
});

export type RootProps = Part<Pick<Menu.RootProps, "defaultOpen" | "open" | "onOpenChange" | "modal">> & {
  /** The shared appearance of both buttons. @default "secondary" */
  variant?: Variant;
  /** The shared button height. @default "md" */
  size?: Size;
  /** Disables both buttons. @default false */
  disabled?: boolean;
  /** An Action, a Trigger, and the alternatives in Menu.Content. @default undefined */
  children?: ReactNode;
};

/**
 * Joins a default action to a chevron that opens a menu of alternatives.
 *
 * Use when:
 * - one action is the default and should run in one press, while related actions are available in a menu
 *
 * Don't use when:
 * - there are no related actions to reveal: use Button
 * - none of the actions is the default: use Menu
 *
 * @kind action
 */
export function Root({ variant = "secondary", size = "md", disabled = false, children, ...props }: RootProps) {
  return (
    <Menu.Root {...strip(props)} disabled={disabled}>
      <SplitContext.Provider value={{ variant, size, disabled }}>
        <div className="inline-flex max-w-full align-middle">{children}</div>
      </SplitContext.Provider>
    </Menu.Root>
  );
}

export type ActionProps = Part<BaseButton.Props, "onClick">;

/** Runs the visible default action. */
export function Action({ disabled, ...props }: ActionProps) {
  const split = useContext(SplitContext);
  return (
    <BaseButton
      {...strip(props)}
      disabled={split.disabled || disabled}
      className={cx(
        "min-w-0 rounded-s-md text-center wrap-break-word",
        segmentClasses,
        sizeClasses[split.size],
        actionPaddingClasses[split.size],
        variantClasses[split.variant],
        split.variant === "outline" && "border-s border-y border-line",
      )}
    />
  );
}

export type TriggerProps = Part<Pick<BaseMenu.Trigger.Props, "disabled" | "id">> & {
  /** An accessible name for the chevron, such as “Send options”. @default undefined */
  "aria-label": string;
};

/** Opens the alternatives in Menu.Content. */
export function Trigger(props: TriggerProps) {
  const { variant, size } = useContext(SplitContext);
  return (
    <BaseMenu.Trigger
      {...strip(props)}
      type="button"
      className={cx(
        "shrink-0 rounded-e-md",
        segmentClasses,
        sizeClasses[size],
        triggerWidthClasses[size],
        variantClasses[variant],
        triggerVariantClasses[variant],
      )}
    >
      <CaretDownIcon aria-hidden weight="bold" className="size-3" />
    </BaseMenu.Trigger>
  );
}
