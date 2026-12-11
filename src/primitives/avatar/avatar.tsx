"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { strip, type Part } from "../../part";

const variantClasses = {
  person: "bg-surface-muted",
  agent: "bg-success-subtle",
} as const;

const sizeClasses = {
  sm: "size-5 text-micro",
  md: "size-7 text-caption",
  lg: "size-12 text-title",
} as const;

export type RootProps = Omit<Part<BaseAvatar.Root.Props>, "children"> & {
  /** Who the avatar stands for. It's the image's alt text and what screen readers announce in place of the initials. */
  name: string;
  /** One or two letters, shown when there's no image or it fails to load. Screen readers skip them and read `name`. */
  initials: string;
  /**
   * The person's photo. The initials show until it loads, and stay if it fails.
   * @default undefined
   */
  src?: string;
  /**
   * `person` for a person, on a neutral fill. `agent` for an AI agent, on a pale green fill.
   * @default "person"
   */
  variant?: keyof typeof variantClasses;
  /**
   * The avatar's diameter: `sm` 20px for compact rows and headers, `md` 28px by default, `lg` 48px for profile headers.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
};

/**
 * A compact identity marker for a person or agent, with an image or initials.
 *
 * Use when:
 * - identifying the author, assignee, or agent on an item
 * - showing the people attached to an item together with Avatar.Group
 *
 * @kind layout
 */
export function Root({ name, initials, src, variant = "person", size = "md", ...props }: RootProps) {
  return (
    <BaseAvatar.Root
      {...strip(props)}
      className={cx(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium text-ink",
        variantClasses[variant],
        sizeClasses[size],
      )}
    >
      {src && <BaseAvatar.Image src={src} alt={name} className="size-full object-cover" />}
      <BaseAvatar.Fallback>
        <span aria-hidden="true">{initials}</span>
        <span className="sr-only">{name}</span>
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export type GroupProps = {
  /** The avatars, in order. Each overlaps the one before it, separated by a ring in the page color. */
  children: ReactNode;
};

/** Several avatars stacked in a row, such as the people assigned to an item. */
export function Group({ children }: GroupProps) {
  return <div className="isolate inline-flex -space-x-1 *:relative *:ring-2 *:ring-surface rtl:space-x-reverse">{children}</div>;
}
