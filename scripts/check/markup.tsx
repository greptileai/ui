import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Link, LinkProvider, type LinkComponentProps } from "../../src/link";
import * as Item from "../../src/primitives/item/item";

function RouterLink(props: LinkComponentProps) {
  return createElement("a", { ...props, "data-routed": "" });
}

export function checkMarkup() {
  const localLink = renderToStaticMarkup(
    <LinkProvider link={RouterLink}><Link href="/local">Local page</Link></LinkProvider>,
  );
  assert.match(localLink, /^<a[^>]*data-routed=""/, "local URLs must use the registered router");

  const browserLinks: LinkComponentProps[] = [
    { href: "https://example.com/report.txt" },
    { href: "blob:https://example.com/report" },
    { href: "/report.txt", download: "report.txt" },
    { href: "/report.txt", target: "_blank" },
  ];
  for (const props of browserLinks) {
    const markup = renderToStaticMarkup(
      <LinkProvider link={RouterLink}><Link {...props}>Report</Link></LinkProvider>,
    );
    assert.match(markup, /^<a /);
    assert.doesNotMatch(markup, /data-routed/, `expected browser navigation for ${JSON.stringify(props)}`);
    assert.ok(markup.includes(`href="${props.href}"`));
    if (props.download) assert.match(markup, /download="report\.txt"/);
    if (props.target) assert.match(markup, /target="_blank"/);
  }
  console.log("links: local URLs use the router; external, blob, download and new-tab links use native anchors");

  for (const variant of ["row", "tile"] as const) {
    const content = <Item.Content><Item.Title level={2}>Title</Item.Title></Item.Content>;
    const staticItem = renderToStaticMarkup(<Item.Root variant={variant}>{content}</Item.Root>);
    const buttonItem = renderToStaticMarkup(<Item.Root variant={variant} onClick={() => {}}>{content}</Item.Root>);
    const linkedItem = renderToStaticMarkup(<Item.Root variant={variant} href="/local">{content}</Item.Root>);
    assert.match(staticItem, /<div data-item-part[^>]*><h2 [^>]*>Title<\/h2><\/div>/);
    assert.match(buttonItem, /<span data-item-part[^>]*><span [^>]*>Title<\/span><\/span>/);
    assert.match(linkedItem, /<span data-item-part[^>]*><span [^>]*>Title<\/span><\/span>/);
  }
  console.log("items: static tiles and rows keep headings; interactive tiles and rows use phrasing content");
}
