"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

const trackClasses =
  "flex h-5 w-8 shrink-0 items-center rounded-full border-2 border-transparent bg-line outline-none transition-colors ease-standard duration-standard focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-checked:bg-primary data-invalid:border-danger";

export type SwitchProps = Omit<Part<BaseSwitch.Root.Props>, "children"> & {
  /** The visible label. Clicking it flips the switch. */
  label: ReactNode;
};

/** Takes effect immediately: save the new value in `onCheckedChange`. */
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label className="flex w-fit items-start gap-2 text-body text-ink has-data-disabled:opacity-50">
      <BaseSwitch.Root {...strip(props)} className={trackClasses}>
        <BaseSwitch.Thumb className="size-4 rounded-full bg-surface shadow-raised transition ease-standard duration-standard data-checked:translate-x-3" />
      </BaseSwitch.Root>
      {label}
    </label>
  );
}
