"use client";

import { createContext, createElement, useContext, type ComponentPropsWithRef, type ComponentType, type ReactNode } from "react";

/** What an app's link component receives: an anchor's props, with `href` required. Next.js's `Link` takes them as they are. */
export type LinkComponentProps = ComponentPropsWithRef<"a"> & { href: string };

/** An app's link component, such as Next.js's `Link`, or React Router's wrapped to take `href`. */
export type LinkComponent = ComponentType<LinkComponentProps>;

const LinkContext = createContext<LinkComponent | "a">("a");

export type LinkProviderProps = {
  /**
   * The app's link component. The app's router handles local links, while external URLs, downloads and links targeting
   * a different browsing context use the browser.
   */
  link: LinkComponent;
  children: ReactNode;
};

/**
 * Registers the app's link component once, near the root, so the library's links go through the app's router.
 * Without it they're plain `<a>` elements and every click reloads the page.
 */
export function LinkProvider({ link, children }: LinkProviderProps) {
  return <LinkContext.Provider value={link}>{children}</LinkContext.Provider>;
}

/**
 * For the library's components: a navigation link, rendered with the app's link component or a plain `<a>`. Use it as
 * `<Link href=…>`, or pass it to a Base UI part's `render`.
 */
export function Link(props: LinkComponentProps) {
  const RouterLink = useContext(LinkContext);
  const { href, target, download, rel } = props;
  const browser = (target && target !== "_self") || (download != null && download !== false) ||
    /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href);
  return createElement(browser ? "a" : RouterLink, {
    ...props,
    rel: target === "_blank" ? (rel ?? "noopener noreferrer") : rel,
  });
}
