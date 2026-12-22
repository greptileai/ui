"use client";

import { Button as BaseButton } from "@base-ui/react/button";
import type { ReactNode } from "react";
import { Link, type LinkComponentProps } from "../../link";
import { strip, type Part } from "../../part";

const focusClasses =
  "rounded-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus";

type DestinationProps = Part<Pick<LinkComponentProps, "href" | "target" | "rel" | "download" | "children">> & {
  disabled?: never;
};

type ActionProps = Part<Pick<BaseButton.Props, "children" | "disabled">, "onClick"> & {
  href?: never;
  /** Runs an action in place instead of navigating. @default undefined */
  onClick: NonNullable<BaseButton.Props["onClick"]>;
};

type TextProps = Part<{ children: ReactNode }> & {
  href?: never;
  disabled?: never;
};

export type InlineLinkProps = (DestinationProps | ActionProps | TextProps) & {
  /** Use the surrounding text color with `inherit`. @default "info" */
  tone?: "info" | "inherit";
};

/**
 * Underlined text that follows the surrounding font size and line height. It renders a link with `href`, a button
 * with `onClick`, or a non-interactive span with neither. Use `tone="inherit"` to match surrounding text color,
 * such as in an error message. On a tinted surface it inherits color by default.
 *
 * Use when:
 * - linking to a destination in running text without a preview
 * - opening details from an inline reference, such as a mention in a message
 * - marking a mention in running text when there's nothing to open
 *
 * Don't use when:
 * - previewing where a link in running text goes: use LinkPreview
 * - presenting a standalone action or disclosure: use Button
 *
 * @kind action
 */
export function InlineLink({ tone = "info", ...props }: InlineLinkProps) {
  const inlineLinkClasses = `underline underline-offset-2 ${tone === "inherit" ? "text-current" : "text-info in-surface-tinted:text-current"}`;
  if (props.href !== undefined) {
    return <Link {...strip(props)} className={`${inlineLinkClasses} ${focusClasses}`} />;
  }
  if (props.onClick !== undefined) {
    return (
      <BaseButton
        {...strip(props)}
        type="button"
        className={`${inlineLinkClasses} ${focusClasses} not-data-disabled:cursor-pointer data-disabled:opacity-50`}
      />
    );
  }
  return <span className={inlineLinkClasses}>{props.children}</span>;
}
