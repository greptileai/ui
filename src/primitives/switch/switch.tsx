import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import type { Part } from "../../part";

const trackClasses =
  "flex h-5 w-8 shrink-0 items-center rounded-full border-2 border-transparent bg-line outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 data-checked:bg-primary data-invalid:border-danger";

export type SwitchProps = Omit<Part<BaseSwitch.Root.Props>, "children"> & {
  /** The visible label. Clicking it flips the switch. */
  label: ReactNode;
};

/** Takes effect immediately: save the new value in `onCheckedChange`. */
export function Switch({ label, className, ...props }: SwitchProps) {
  return (
    <label className={cx("flex w-fit items-start gap-2 text-md text-ink has-data-disabled:opacity-50", className)}>
      <BaseSwitch.Root {...props} className={trackClasses}>
        <BaseSwitch.Thumb className="size-4 rounded-full bg-surface shadow-raised transition data-checked:translate-x-3" />
      </BaseSwitch.Root>
      {label}
    </label>
  );
}
