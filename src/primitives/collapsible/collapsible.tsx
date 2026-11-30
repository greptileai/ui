"use client";

import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";
import { strip, type Part } from "../../part";
import { Button, type ButtonLook } from "../button/button";

export type RootProps = Part<BaseCollapsible.Root.Props>;

/**
 * A section that a button shows and hides in place, pushing the content below it down. Starts closed unless
 * `defaultOpen` or `open` says otherwise.
 *
 * Use when:
 * - details most people skip, such as the steps behind a tool's result or the log behind a status
 * - controls that only matter after a choice, such as the text box behind an Other answer
 *
 * Don't use when:
 * - switching between several views of the same item: use Tabs
 * - help or a quick edit that floats over the page and closes when people click away: use Popover
 * - a list of actions to run: use Menu
 *
 * @kind layout
 */
export function Root(props: RootProps) {
  return <BaseCollapsible.Root {...strip(props)} className="flex min-w-0 flex-col items-start gap-2" />;
}

export type TriggerProps = Part<BaseCollapsible.Trigger.Props> & ButtonLook;

/** The button that shows and hides the panel. It looks like a Button and sets its own `aria-expanded`. */
export function Trigger({ variant, size, ...props }: TriggerProps) {
  return <BaseCollapsible.Trigger {...strip(props)} render={<Button variant={variant} size={size} />} />;
}

export type PanelProps = Part<BaseCollapsible.Panel.Props>;

/** The section the trigger shows and hides. It fills the width of the Root and fades in and out. */
export function Panel(props: PanelProps) {
  return (
    <BaseCollapsible.Panel
      {...strip(props)}
      className="w-full min-w-0 text-body text-ink transition ease-standard duration-standard data-ending-style:opacity-0 data-starting-style:opacity-0"
    />
  );
}
