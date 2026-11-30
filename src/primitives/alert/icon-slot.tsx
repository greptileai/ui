import type { ReactNode } from "react";

/**
 * Alert's 16px icon slot, level with the first line of the text beside it, shared with Toast. The text says what the
 * icon shows, so screen readers skip it.
 */
export function IconSlot({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="flex h-5 w-4 shrink-0 items-center justify-center">
      {children}
    </span>
  );
}
