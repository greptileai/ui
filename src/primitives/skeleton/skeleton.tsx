export type SkeletonProps = {
  /**
   * The shape of the content it stands in for: `text` for a paragraph or a list row, `card` for a card with a header, `line` for a single bar such as a table cell.
   * @default "text"
   */
  variant?: "text" | "card" | "line";
};

/**
 * A placeholder in the shape of content that's still loading, such as text, a list row or a card, so the layout holds
 * until the data arrives. It's hidden from screen readers: set `aria-busy` on the region it fills until the content
 * replaces it.
 *
 * Use when:
 * - reserving space for text, a list row or a card while its data loads
 *
 * Don't use when:
 * - reserving space for an image while it loads or is generated: use MediaImage
 * - reserving space for a loading data table: use TableSkeleton
 * - an action people started is running, such as a save: use Button
 *
 * @kind layout
 */
export function Skeleton({ variant = "text" }: SkeletonProps) {
  return (
    <div aria-hidden className="grid w-full gap-2">
      {variant === "card" && (
        <>
          <div className="h-8 rounded-sm bg-surface-muted" />
          <div className="h-2 w-2/3 rounded-sm bg-surface-muted" />
        </>
      )}
      <div className="h-2 rounded-sm bg-surface-muted" />
      {variant !== "line" && <div className="h-2 w-2/3 rounded-sm bg-surface-muted" />}
    </div>
  );
}
