import { requiredStories } from "../src/contract";
import type { CatalogComponent } from "./types";

const storyLabel = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1 $2");
const componentUrl = (id: string) => `?component=${encodeURIComponent(id)}`;

type ComponentPageProps = {
  component: CatalogComponent;
  components: CatalogComponent[];
  storyPage: string;
  storyName: string | null;
};

export function ComponentPage({ component, components, storyPage, storyName }: ComponentPageProps) {
  const { contract, id, example, stories } = component;
  const selected = stories.find(({ name }) => name === (storyName ?? requiredStories[contract.kind][0])) ?? stories[0];
  return (
    <>
      <header className="pb-8">
        <h1 className="font-heading text-h1 font-medium">{contract.name}</h1>
        <p className="mt-2 text-title text-ink-muted">{contract.purpose}</p>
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
                className="rounded-md px-3 py-2 text-caption hover:bg-surface-muted aria-current:bg-surface-muted aria-current:font-medium"
              >
                {storyLabel(name)}
              </a>
            ))}
          </nav>
          <iframe
            data-story-preview
            title={`${contract.name} · ${storyLabel(selected.name)}`}
            src={`${storyPage}?story=${encodeURIComponent(`${id}/${selected.name}`)}`}
            className={selected.viewport === "mobile" ? "mt-3 w-full max-w-sm rounded-lg border border-line" : "mt-3 w-full rounded-lg border border-line"}
          />
        </section>
      )}
      {example && (
        <section className="border-t border-line py-6">
          <h2 className="font-heading text-h2 font-medium">Usage</h2>
          <pre className="mt-3 rounded-lg bg-surface-muted p-4 text-caption whitespace-pre-wrap"><code>{example}</code></pre>
        </section>
      )}
      <section className="border-t border-line py-6">
        <h2 className="font-heading text-h2 font-medium">When to use</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-title">
          {contract.useWhen.map((reason) => <li key={reason}>{reason}</li>)}
        </ul>
        {contract.avoidWhen.length > 0 && (
          <>
            <h3 className="mt-6 font-heading text-h3 font-medium">Related components</h3>
            <ul className="mt-3 space-y-2 text-title">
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
