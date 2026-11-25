import "./catalog.css";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { cx } from "../src/cx";
import { components, ComponentPage, loadStories, StoryPreview } from "./component-pages";
import { ColorPage, TypographyPage } from "./foundations";

const params = new URLSearchParams(window.location.search);
const component = components.find(({ id }) => id === params.get("component"));
const typography = params.get("foundation") === "typography";
const preview = params.get("preview");
const storyName = params.get("story");
const storyComponent = preview ?? component?.id;
const stories = storyComponent ? await loadStories(storyComponent) : [];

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

function Catalog() {
  return (
    <div className="min-h-screen bg-surface text-ink lg:flex">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-surface focus:p-3">
        Skip to content
      </a>
      <aside className="border-b border-line bg-surface-muted p-5 lg:sticky lg:top-0 lg:h-dvh lg:w-xs lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0 lg:p-6">
        <a className="font-heading text-h3 font-medium" href="./">Greptile UI</a>
        <nav aria-label="Design system" className="mt-5 grid grid-cols-3 gap-2 text-md lg:grid-cols-1 lg:gap-4">
          <div>
            <p className="px-3 py-2 text-sm font-medium text-ink-muted">Foundations</p>
            <ul>
              <NavLink href="?foundation=typography" current={typography && !component}>Typography</NavLink>
              <NavLink href="./" current={!typography && !component}>Color</NavLink>
            </ul>
          </div>
          {["Primitives", "Components"].map((section) => (
            <div key={section}>
              <p className="px-3 py-2 text-sm font-medium text-ink-muted">
                {section === "Primitives" ? "Package primitives" : "Package components"}
              </p>
              <ul>
                {components.filter((entry) => entry.section === section).map(({ id, contract }) => (
                  <NavLink key={id} href={`?component=${id}`} current={component?.id === id}>{contract.name}</NavLink>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>
      <main id="content" className="min-w-0 flex-1 px-5 py-8 sm:px-8 lg:px-12 lg:py-10">
        <div className="mx-auto max-w-page">
          {component
            ? <ComponentPage component={component} stories={stories} storyName={storyName} />
            : typography ? <TypographyPage /> : <ColorPage />}
        </div>
      </main>
    </div>
  );
}

document.title = `${component?.contract.name ?? (typography ? "Typography" : "Color")} · Greptile UI`;
createRoot(document.getElementById("root")!).render(
  preview === null ? <Catalog /> : <StoryPreview stories={stories} storyName={storyName} />,
);
