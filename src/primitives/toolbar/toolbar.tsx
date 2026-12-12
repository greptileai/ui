"use client";

import { Toolbar as BaseToolbar } from "@base-ui/react/toolbar";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook, type ButtonProps } from "../button/button";

const orientationClasses = {
  horizontal: "inline-flex items-center",
  vertical: "grid grid-cols-1 content-start",
} as const;

const gapClasses = {
  none: "",
  tight: "gap-1",
  default: "gap-2",
} as const;

export type RootProps = Part<BaseToolbar.Root.Props> & {
  /**
   * Direction of the toolbar and its arrow-key navigation.
   * @default "horizontal"
   */
  orientation?: keyof typeof orientationClasses;
  /**
   * Space between controls: `none` for stacked list rows, `tight` for dense icon rails, `default` for standard toolbars.
   * @default "tight"
   */
  gap?: keyof typeof gapClasses;
};

/**
 * A row or column of action buttons that acts as one tab stop, with arrow keys moving focus between controls.
 *
 * Use when:
 * - a group of related buttons that stay open while you pick, such as a picker rail or formatting bar
 * - a dense column or row of icon buttons that should share one tab stop
 *
 * Don't use when:
 * - a list of actions that closes when one is picked: use Menu
 * - switching between views of the same page: use Tabs
 * - choosing one of a few short mutually exclusive options: use SegmentedControl
 *
 * @kind action
 */
export function Root({ orientation = "horizontal", gap = "tight", ...props }: RootProps) {
  return (
    <BaseToolbar.Root
      {...strip(props)}
      orientation={orientation}
      className={cx(orientationClasses[orientation], gapClasses[gap])}
    />
  );
}

export type ToolbarButtonProps = Part<BaseToolbar.Button.Props, "onClick"> &
  ButtonLook & Pick<ButtonProps, "leadingIcon" | "loading">;

/** A Button inside a Toolbar, participating in its roving arrow-key focus. */
export function ToolbarButton({ variant, size, leadingIcon, loading, ...props }: ToolbarButtonProps) {
  return (
    <BaseToolbar.Button
      {...strip(props)}
      render={<Button variant={variant} size={size} leadingIcon={leadingIcon} loading={loading} />}
    />
  );
}
