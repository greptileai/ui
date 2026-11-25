"use client";

import { Avatar as BaseAvatar } from "@base-ui/react/avatar";
import type { ReactNode } from "react";
import { strip, type Part } from "../../part";

export type AvatarProps = Omit<Part<BaseAvatar.Root.Props>, "children"> & {
  name: string;
  initials: string;
  src?: string;
  variant?: "person" | "agent";
};

const variantClasses = { person: "bg-surface-chip", agent: "bg-avatar-agent" } as const;

/**
 * A compact identity marker for a person or agent, with an image or initials.
 *
 * Use when:
 * - identifying the author, assignee, or agent on an item
 * - showing the people attached to an item together with Avatar.Group
 *
 * @kind layout
 */
export function Root({ name, initials, src, variant = "person", ...props }: AvatarProps) {
  return (
    <BaseAvatar.Root {...strip(props)} className={`inline-flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full text-caption text-field-ink ${variantClasses[variant]}`}>
      <span className="sr-only">{name}</span>
      {src && <BaseAvatar.Image src={src} alt="" className="size-full object-cover" />}
      <BaseAvatar.Fallback aria-hidden>{initials}</BaseAvatar.Fallback>
    </BaseAvatar.Root>
  );
}

export function Group({ children }: { children: ReactNode }) {
  return <div className="isolate inline-flex -space-x-2 *:relative *:shadow-raised *:ring-2 *:ring-field-surface rtl:space-x-reverse">{children}</div>;
}
