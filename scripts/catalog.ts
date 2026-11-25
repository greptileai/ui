#!/usr/bin/env bun
// The catalog: a local site that shows the theme's colors and type, and each component's contract, example and
// stories. `bun run catalog` builds and serves it, and rebuilds it when src/ or catalog/ changes; reload the page to see
// a change.
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, watch, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { CatalogComponent, CatalogData, Token } from "../catalog/types";
import { layers } from "../src/contract";
import { buildStories, bundle, serve, storyViewport } from "../tools/harness";

const root = join(import.meta.dir, "..");
const dist = join(root, ".see", "catalog");
const next = `${dist}-next`;

/** Each variable src/theme.css sets, with the comment after it on the same line. */
function themeTokens(): Token[] {
  const css = readFileSync(join(root, "src", "theme.css"), "utf8");
  const theme = css.slice(css.indexOf("@theme"));
  return [...theme.matchAll(/(--[\w-]+)\s*:\s*([^;]+);[ \t]*(?:\/\*\s*(.*?)\s*\*\/)?/g)].map(([, name, value, note]) => ({
    name,
    value: value.replace(/\s+/g, " ").trim(),
    note,
  }));
}

/** Every component with a contract, sorted by name. Bun caches imports, so each build imports with a fresh query. */
async function catalogData(storyPage: string): Promise<CatalogData> {
  const load = (file: string) => import(`${file}?${Date.now()}`);
  const components: CatalogComponent[] = [];
  for (const layer of layers) {
    const dir = join(root, "src", `${layer}s`);
    for (const id of existsSync(dir) ? readdirSync(dir) : []) {
      const file = (suffix: string) => join(dir, id, `${id}.${suffix}`);
      if (!existsSync(file("contract.ts"))) continue;
      const stories = existsSync(file("stories.tsx")) ? await load(file("stories.tsx")) : {};
      components.push({
        id,
        layer,
        contract: (await load(file("contract.ts"))).default,
        example: existsSync(file("example.tsx")) ? readFileSync(file("example.tsx"), "utf8").trimEnd() : "",
        stories: Object.keys(stories)
          .filter((name) => name !== "default")
          .map((name) => ({ name, viewport: storyViewport(stories[name]) })),
      });
    }
  }
  components.sort((a, b) => a.contract.name.localeCompare(b.contract.name));
  return { storyPage, components, tokens: themeTokens() };
}

/** Builds the catalog beside the one being served and swaps it in, so a failed build leaves the last one up. */
async function buildCatalog(storyPage: string): Promise<void> {
  rmSync(next, { recursive: true, force: true });
  await bundle(join(root, "catalog", "index.html"), next);
  writeFileSync(join(next, "data.json"), JSON.stringify(await catalogData(storyPage)));
  rmSync(dist, { recursive: true, force: true });
  renameSync(next, dist);
}

const storyPage = await serve(await buildStories(root));
await buildCatalog(storyPage.url);
const { url } = await serve(dist);
console.log(`The catalog is at ${url}. It rebuilds when src/ or catalog/ changes; reload to see it. Ctrl-C stops it.`);

// Rebuild once a burst of changes settles, one build at a time.
let timer: ReturnType<typeof setTimeout> | undefined;
let building = Promise.resolve();
for (const dir of ["src", "catalog"]) {
  watch(join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      building = building
        .then(() => buildStories(root))
        .then(() => buildCatalog(storyPage.url))
        .then(() => console.log("Rebuilt the catalog."), console.error);
    }, 100);
  });
}
