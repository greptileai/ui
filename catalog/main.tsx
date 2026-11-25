import { StrictMode, type ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { layers, type Layer } from "../src/contract";
import { cx } from "../src/cx";
import { ComponentPage, storiesOf, StoryPreview } from "./component-pages";
import { ColorPage, TypographyPage } from "./foundations";
import type { CatalogComponent, Token } from "./types";

const sections: Record<Layer, string> = { composite: "Composites", primitive: "Primitives" };

function NavLink({ children, href, current }: { children: ReactNode; href: string; current: boolean }) {
  return (
    <li>
      <a
        href={href}
        aria-current={current ? "page" : undefined}
        className={cx(
          "block rounded-md px-3 py-2 hover:bg-surface-pressed",
          current ? "bg-surface font-medium text-ink" : "text-ink-muted",
        )}
      >
        {children}
      </a>
    </li>
  );
}

type CatalogProps = {
  components: CatalogComponent[];
  tokens: Token[];
  component: CatalogComponent | undefined;
  typography: boolean;
  storyName: string | null;
};

function Catalog({ components, tokens, component, typography, storyName }: CatalogProps) {
  return (
    <div className="min-h-screen bg-surface text-ink lg:flex">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface focus:p-3">
        Skip to content
      </a>
      <aside className="border-b border-line bg-surface-muted p-5 lg:sticky lg:top-0 lg:h-dvh lg:w-3xs lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-6">
        <a className="font-heading text-h3 font-medium" href="./">Greptile UI</a>
        <nav aria-label="Design system" className="mt-5 grid grid-cols-3 gap-2 text-body lg:grid-cols-1 lg:gap-4">
          <div>
            <p className="px-3 py-2 text-caption font-medium text-ink-muted">Foundations</p>
            <ul>
              <NavLink href="?foundation=typography" current={typography && !component}>Typography</NavLink>
              <NavLink href="./" current={!typography && !component}>Color</NavLink>
            </ul>
          </div>
          {layers.map((layer) => (
            <div key={layer}>
              <p className="px-3 py-2 text-caption font-medium text-ink-muted">{sections[layer]}</p>
              <ul>
                {components.filter((entry) => entry.layer === layer).map(({ id, contract }) => (
                  <NavLink key={id} href={`?component=${encodeURIComponent(id)}`} current={component?.id === id}>
                    {contract.name}
                  </NavLink>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <main id="content" className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-page">
          {component ? (
            <ComponentPage component={component} components={components} storyName={storyName} />
          ) : typography ? (
            <TypographyPage tokens={tokens} />
          ) : (
            <ColorPage tokens={tokens} />
          )}
        </div>
      </main>
    </div>
  );
}

/**
 * Renders the catalog from what scripts/catalog.ts found. `?component=<id>` opens a component, `?foundation=typography`
 * the type page, and `?preview=<id>&story=<Story>` renders one story alone, for the component page's iframe.
 */
export function renderCatalog(found: CatalogComponent[], tokens: Token[]) {
  const components = [...found].sort((a, b) => a.contract.name.localeCompare(b.contract.name));
  const params = new URLSearchParams(window.location.search);
  const preview = params.get("preview");
  const component = components.find(({ id }) => id === (preview ?? params.get("component")));
  const typography = params.get("foundation") === "typography";
  const storyName = params.get("story");
  const root = document.getElementById("root");
  if (!root) return;

  document.title = `${component?.contract.name ?? (typography ? "Typography" : "Color")} · Greptile UI`;
  createRoot(root).render(
    <StrictMode>
      {preview === null ? (
        <Catalog components={components} tokens={tokens} component={component} typography={typography} storyName={storyName} />
      ) : (
        <StoryPreview stories={component ? storiesOf(component) : []} storyName={storyName} />
      )}
    </StrictMode>,
  );
}
