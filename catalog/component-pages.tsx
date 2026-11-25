import { requiredStories, type Contract } from "../src/contract";
import type { Story } from "../src/stories";

const contracts = import.meta.glob<Contract>("../src/components/*/*.contract.ts", { import: "default", eager: true });
const storyModules = import.meta.glob<Record<string, unknown>>("../src/components/*/*.stories.tsx");
const composites = new Set(["alert-dialog", "dialog", "drawer", "field", "menu", "popover", "select", "tabs"]);

function isStory(value: unknown): value is Story {
  return typeof value === "object" && value !== null && "render" in value && typeof value.render === "function";
}

export const components = Object.entries(contracts)
  .map(([path, contract]) => {
    const id = path.split("/")[3];
    return { id, contract, section: composites.has(id) ? "Components" : "Primitives" };
  })
  .sort((a, b) => a.contract.name.localeCompare(b.contract.name));

type Component = (typeof components)[number];
type NamedStory = { name: string; value: Story };

export async function loadStories(id: string): Promise<NamedStory[]> {
  const load = storyModules[`../src/components/${id}/${id}.stories.tsx`];
  if (!load) return [];
  const exports = await load();
  return Object.entries(exports).flatMap(([name, value]) => isStory(value) ? [{ name, value }] : []);
}

const storyLabel = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1 $2");
const componentUrl = (id: string) => `?component=${encodeURIComponent(id)}`;
const storyUrl = (id: string, name: string) => `?preview=${encodeURIComponent(id)}&story=${encodeURIComponent(name)}`;

export function StoryPreview({ stories, storyName }: { stories: NamedStory[]; storyName: string | null }) {
  const Renderer = stories.find(({ name }) => name === storyName)?.value.render;
  return (
    <main className="min-h-screen bg-surface p-4 text-ink">
      {Renderer ? <Renderer /> : <p>Preview unavailable.</p>}
    </main>
  );
}

export function ComponentPage({ component, stories, storyName }: { component: Component; stories: NamedStory[]; storyName: string | null }) {
  const { contract, id } = component;
  const selected = stories.find(({ name }) => name === (storyName ?? requiredStories[contract.kind][0])) ?? stories[0];
  const narrow = selected?.value.parameters?.viewport?.defaultViewport === "mobile";
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">{contract.name}</h1>
        <p className="mt-2 text-lg text-ink-muted">{contract.purpose}</p>
      </header>
      {selected && (
        <section className="border-t border-line py-6" aria-labelledby="examples">
          <h2 id="examples" className="font-heading text-h2 font-medium">Examples</h2>
          <nav aria-label="Examples" className="mt-3 flex flex-wrap gap-2">
            {stories.map(({ name }) => (
              <a
                key={name}
                href={`${componentUrl(id)}&story=${encodeURIComponent(name)}#examples`}
                aria-current={name === selected.name ? "true" : undefined}
                className="rounded-md px-3 py-2 text-sm hover:bg-surface-muted aria-current:bg-surface-muted aria-current:font-medium"
              >
                {storyLabel(name)}
              </a>
            ))}
          </nav>
          <iframe
            data-story-preview
            title={`${contract.name} · ${storyLabel(selected.name)}`}
            src={storyUrl(id, selected.name)}
            className={narrow ? "mt-3 w-full max-w-sm rounded-lg border border-line" : "mt-3 w-full rounded-lg border border-line"}
          />
        </section>
      )}
      <section className="border-t border-line py-6">
        <h2 className="font-heading text-h2 font-medium">Usage</h2>
        <pre className="mt-3 overflow-x-auto rounded-lg bg-surface-muted p-4 text-sm"><code>{contract.example}</code></pre>
      </section>
      <section className="border-t border-line py-6">
        <h2 className="font-heading text-h2 font-medium">When to use</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-lg">
          {contract.useWhen.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
        {contract.avoidWhen.length > 0 && (
          <>
            <h3 className="mt-6 font-heading text-h3 font-medium">Related components</h3>
            <ul className="mt-3 space-y-2 text-lg">
              {contract.avoidWhen.map(({ use, when }) => {
                const alternative = components.find((entry) => entry.contract.name === use);
                return (
                  <li key={when}>
                    Use {alternative ? <a className="underline" href={componentUrl(alternative.id)}>{use}</a> : use} when {when}.
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>
    </>
  );
}
