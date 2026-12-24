"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import { Link, type LinkComponentProps } from "../../link";
import { strip, type Part } from "../../part";

const variantClasses = {
  primary: "bg-primary text-on-primary hover:not-data-disabled:bg-primary-hover active:not-data-disabled:bg-primary-hover",
  secondary:
    "bg-surface-muted text-ink hover:not-data-disabled:bg-surface-pressed active:not-data-disabled:bg-surface-pressed",
  outline:
    "border border-line bg-surface text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed data-popup-open:bg-surface-muted",
  ghost: "text-ink hover:not-data-disabled:bg-surface-muted active:not-data-disabled:bg-surface-pressed",
  "ghost-strong": "text-ink hover:not-data-disabled:bg-surface-pressed active:not-data-disabled:bg-surface-pressed",
  plain: "text-ink-muted hover:not-data-disabled:text-ink active:not-data-disabled:text-ink focus-visible:text-ink",
  overlay: "absolute inset-0 cursor-pointer bg-transparent",
  danger:
    "bg-danger-subtle text-danger hover:not-data-disabled:bg-danger-subtle-pressed active:not-data-disabled:bg-danger-subtle-pressed",
  green:
    "tint-green button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  lichen:
    "tint-lichen button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  axolotl:
    "tint-axolotl button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  pollen:
    "tint-pollen button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  pond:
    "tint-pond button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
  "tree-frog":
    "tint-tree-frog button-tinted hover:not-data-disabled:button-tinted-pressed active:not-data-disabled:button-tinted-pressed",
} as const;

const ghostIconClasses =
  "text-ink-muted hover:not-data-disabled:text-ink active:not-data-disabled:bg-surface-pressed focus-visible:text-ink aria-pressed:text-ink data-popup-open:text-ink data-pressed-when-open:data-pressed:bg-surface-pressed";

const sizeClasses = {
  compact: "min-h-6 gap-1 rounded-md px-2 py-1 text-micro",
  sm: "min-h-7 gap-2 rounded-md px-2 py-1 text-caption",
  md: "min-h-8 gap-2 rounded-md px-3 py-1 text-body",
  lg: "min-h-10 gap-2 rounded-md px-4 py-1 text-body",
  icon: "size-6 shrink-0 rounded-md",
  "icon-lg": "size-8 shrink-0 rounded-md",
  "icon-round": "size-8 shrink-0 rounded-full shadow-surface-control",
} as const;

const plainSizeClasses = {
  compact: "gap-1 rounded-sm text-micro",
  sm: "gap-1 rounded-sm text-caption",
  md: "gap-1 rounded-sm text-body",
  lg: "gap-1 rounded-sm text-title",
  icon: "size-6 shrink-0 rounded-sm",
  "icon-lg": "size-8 shrink-0 rounded-sm",
  "icon-round": "size-8 shrink-0 rounded-full",
} as const;

const focusClasses =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

type ActionProps = Part<BaseButton.Props, "onClick" | "onMouseEnter" | "onFocus"> & {
  href?: never;
  /**
   * `primary` for the one main action on a surface, `secondary` for the others, `outline` for a bordered button that
   * sits beside inputs and selects, `ghost` for toolbars and a row's menu trigger, `ghost-strong` for a transparent
   * control on an already-muted surface that needs a stronger hover fill, `plain` for flush inline text
   * disclosures that brighten on hover without a fill box, `danger` for a destructive action.
   * `overlay` fills a positioned visual surface with a transparent hit target; leave it empty and give it an
   * `aria-label`. It does not use size.
   * The colored variants tint the button in a Greptile brand color, for the occasional expressive action: reach for
   * `green` first.
   * @default "secondary"
   */
  variant?: keyof typeof variantClasses;
  /**
   * The button's height: `compact` 24px, `sm` 28px, `md` 32px, `lg` 40px. Next to a field, match the field's height.
   * With `variant="plain"`, `compact`–`lg` pick the text size (`micro`, `caption`, `body`, `title`) without padding or
   * a fixed height. `icon` is a compact 24px square; `icon-lg` is a roomier 32px square without enlarging its glyph.
   * `icon-round` is a 32px circular floating icon button. All icon sizes need an `aria-label`.
   * @default "md"
   */
  size?: keyof typeof sizeClasses;
  /**
   * An icon before the label, in a 16px slot. It's decorative, so screen readers skip it.
   * @default undefined
   */
  leadingIcon?: ReactNode;
  /**
   * Shows a spinner in the icon slot and ignores presses until the action finishes. The button stays focusable and
   * keeps its label.
   * @default false
   */
  loading?: boolean;
};

type InlineLinkProps = Part<Pick<LinkComponentProps, "href" | "target" | "rel" | "download" | "id" | "aria-label" | "children">> & {
  leadingIcon?: never;
  loading?: never;
  /**
   * A small inline text link with no button chrome; using `href` selects this look.
   * @default "link"
   */
  variant?: "link";
  /**
   * `sm` for caption text or `md` for body text.
   * @default "sm"
   */
  size?: "sm" | "md";
};

export type ButtonProps = ActionProps | InlineLinkProps;

/**
 * Runs an action on the current page or links to a destination.
 *
 * Use when:
 * - submitting or cancelling a form
 * - an action on the current page or item, such as Save, Export, Publish
 * - an icon-only action in a toolbar or row, labelled with aria-label
 * - a flush inline text disclosure or trigger, with `variant="plain"`
 * - a transparent action over visual content, with `variant="overlay"`
 * - an inline link, including opening or downloading a file, with `href`
 *
 * Don't use when:
 * - linking or acting inside prose where the typography must match the text: use InlineLink
 * - adding a custom option beside circular appearance previews: use Swatch
 * - offering a default action with a menu of alternatives: use SplitButton
 * - asking the user to confirm a destructive action before running it: use ConfirmDialog
 * - switching something on and off with the same button, such as a filter or Pause: use Toggle
 * - a filter in a row of filters above a list: use FilterChip
 * - a primary action at the top of a sidebar, such as New session or Create bot: use Sidebar
 *
 * @kind action
 */
export function Button(props: ButtonProps) {
  if (props.href !== undefined) {
    const { variant: _variant, size = "sm", ...linkProps } = props;
    return (
      <Link
        {...strip(linkProps)}
        className={cx(
          focusClasses,
          "rounded-sm font-regular text-info no-underline hover:underline focus-visible:underline",
          size === "sm" ? "text-caption" : "text-body",
        )}
      />
    );
  }
  return renderAction(props);
}

function renderAction({
  variant = "secondary",
  size = "md",
  leadingIcon,
  loading = false,
  disabled,
  focusableWhenDisabled,
  children,
  ...props
}: ActionProps) {
  const overlay = variant === "overlay";
  const iconOnly = size === "icon" || size === "icon-lg" || size === "icon-round";
  const ghost = variant === "ghost" || variant === "ghost-strong";
  const icon = loading ? (
    <span className="size-3 rounded-full border border-current border-r-transparent motion-safe:animate-spin" />
  ) : (
    leadingIcon
  );

  return (
    <BaseButton
      {...strip(props)}
      disabled={disabled || loading}
      focusableWhenDisabled={focusableWhenDisabled ?? (loading && !disabled)}
      aria-busy={loading || undefined}
      data-loading={loading ? "" : undefined}
      className={cx(
        focusClasses,
        "data-disabled:not-data-loading:opacity-50",
        !overlay && "inline-flex max-w-full items-center justify-center text-center wrap-break-word select-none transition-colors ease-standard duration-standard",
        !overlay && (variant === "plain" ? "font-regular" : "font-medium"),
        ghost && iconOnly
          ? cx(ghostIconClasses, variant === "ghost-strong"
            ? "hover:not-data-disabled:bg-surface-pressed"
            : "hover:not-data-disabled:bg-surface-muted")
          : variantClasses[variant],
        !overlay && (variant === "plain" ? plainSizeClasses[size] : sizeClasses[size]),
      )}
    >
      {icon == null || icon === false ? null : (
        <span aria-hidden="true" className="inline-flex size-4 shrink-0 items-center justify-center">
          {icon}
        </span>
      )}
      {iconOnly && loading ? null : children}
    </BaseButton>
  );
}

/** Props for parts that render as a Button (triggers and close buttons). */
export type ButtonLook = Pick<ActionProps, "variant" | "size">;
