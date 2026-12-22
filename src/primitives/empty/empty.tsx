import type { ReactNode } from "react";
import { cx } from "../../cx";

const variantClasses = {
  card: "max-w-sm rounded-xl bg-surface px-4 py-3 shadow-surface-raised",
  plain: "",
} as const;

export type EmptyProps = {
  /** What's going on, in a few words, such as No matching tasks or Connection interrupted. */
  title: string;
  /**
   * A sentence on why the content isn't here or what happens next, such as Your work is saved. It sits 4px under the
   * title.
   * @default undefined
   */
  description?: string;
  /**
   * A 16px mark before the title that tells an empty view from a failed one at a glance, such as a folder for an empty
   * project or an info mark for a failed load. The title says the same in words, so screen readers skip it.
   * @default undefined
   */
  icon?: ReactNode;
  /**
   * The one thing people can do next, usually a Button, such as Create a task or Try again. It sits after the text and
   * moves below it when the panel is too narrow for both.
   * @default undefined
   */
  action?: ReactNode;
  /**
   * `card` draws the raised panel. `plain` leaves it out, for a container that already draws one, such as Table.Empty
   * inside the table's card.
   * @default "card"
   */
  variant?: keyof typeof variantClasses;
};

/**
 * A raised panel in place of a view's content, saying why the content isn't there and what the user can do next. Its
 * icon tells an empty view from a failed one at a glance.
 *
 * Use when:
 * - a view is empty, such as a project with no tasks or a search with no results
 * - a view couldn't load, and the user can retry or request access
 *
 * Don't use when:
 * - replacing a full screen with a status and next action: use FullScreenSheet
 * - the page's content is still there and usable, and a message explains its state or a failed action: use Alert
 * - a one- or two-word status on a row or record: use Badge
 *
 * @kind layout
 */
export function Empty({ title, description, icon, action, variant = "card" }: EmptyProps) {
  return (
    <div className={cx("flex w-full flex-wrap items-center gap-3 text-ink", variantClasses[variant])}>
      <div className="flex min-w-0 grow basis-1/2 items-start gap-2">
        {icon && (
          <span aria-hidden="true" className="flex h-5 w-4 shrink-0 items-center justify-center">
            {icon}
          </span>
        )}
        <div className="flex min-w-0 flex-col gap-1 wrap-break-word">
          <p className="text-body font-medium">{title}</p>
          {description && <p className="text-body text-ink-muted">{description}</p>}
        </div>
      </div>
      {action && <div className="max-w-full">{action}</div>}
    </div>
  );
}
