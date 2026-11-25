export type SkeletonProps = { variant?: "text" | "card" };

/**
 * A decorative placeholder for content whose layout is known. Set aria-busy on the containing region while it loads.
 *
 * Use when:
 * - reserving space for text, a list row, or a card while data loads
 *
 * @kind layout
 */
export function Skeleton({ variant = "text" }: SkeletonProps) {
  return (
    <div aria-hidden className="grid w-full gap-2">
      {variant === "card" && (
        <>
          <div className="h-skeleton-block rounded-sm bg-surface-inset" />
          <div className="h-skeleton-line w-skeleton-short rounded-sm bg-surface-inset" />
        </>
      )}
      <div className="h-skeleton-line rounded-sm bg-surface-inset" />
      <div className="h-skeleton-line w-skeleton-short rounded-sm bg-surface-inset" />
    </div>
  );
}
