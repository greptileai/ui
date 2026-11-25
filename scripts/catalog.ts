#!/usr/bin/env bun
import { cpSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, watch, writeFileSync } from "node:fs";
import { join } from "node:path";
import type { CatalogComponent, CatalogData, Token } from "../catalog/types";
import { layers } from "../src/guide";
import { buildStoryPage, bundle, serve, storyViewport } from "../tools/harness";

const root = join(import.meta.dir, "..");
const dist = join(root, ".see", "catalog");
const next = `${dist}-next`;
const storyWorkspace = join(root, ".see", "catalog-stories");
const nextStoryWorkspace = `${storyWorkspace}-next`;

function themeTokens(): Token[] {
  const css = readFileSync(join(root, "src", "theme.css"), "utf8");
  const theme = css.slice(css.indexOf("@theme"));
  return [...theme.matchAll(/(--[\w-]+)\s*:\s*([^;]+);[ \t]*(?:\/\*\s*(.*?)\s*\*\/)?/g)].map(([, name, value, note]) => ({
    name,
    value: value.replace(/\s+/g, " ").trim(),
    note,
  }));
}

/** Bun caches imports, so each build imports with a fresh query. */
async function catalogData(storyPage: string): Promise<CatalogData> {
  const load = (file: string) => import(`${file}?${Date.now()}`);
  const components: CatalogComponent[] = [];
  for (const layer of layers) {
    const dir = join(root, "src", `${layer}s`);
    for (const id of existsSync(dir) ? readdirSync(dir) : []) {
      const file = (suffix: string) => join(dir, id, `${id}.${suffix}`);
      if (!existsSync(file("guide.ts"))) continue;
      const stories = existsSync(file("stories.tsx")) ? await load(file("stories.tsx")) : {};
      components.push({
        id,
        layer,
        guide: (await load(file("guide.ts"))).default,
        example: existsSync(file("example.tsx")) ? readFileSync(file("example.tsx"), "utf8").trimEnd() : "",
        stories: Object.keys(stories)
          .map((name) => ({ name, viewport: storyViewport(stories[name]) })),
      });
    }
  }
  components.sort((a, b) => a.guide.name.localeCompare(b.guide.name));
  return { storyPage, components, tokens: themeTokens() };
}

async function buildCatalog(storyPage: string): Promise<void> {
  rmSync(next, { recursive: true, force: true });
  await bundle(join(root, "catalog", "index.html"), next);
  writeFileSync(join(next, "data.json"), JSON.stringify(await catalogData(storyPage)));
  rmSync(dist, { recursive: true, force: true });
  renameSync(next, dist);
}

const storyDist = await buildStoryPage(root, storyWorkspace);
const storyPage = await serve(storyDist);
await buildCatalog(storyPage.url);
const { url } = await serve(dist);
console.log(`The catalog is at ${url}. It rebuilds when src/ or catalog/ changes; reload to see it. Ctrl-C stops it.`);

let timer: ReturnType<typeof setTimeout> | undefined;
let building = Promise.resolve();
for (const dir of ["src", "catalog"]) {
  watch(join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      building = building
        .then(async () => {
          const replacement = await buildStoryPage(root, nextStoryWorkspace);
          const entry = join(replacement, "index.html");
          // Existing requests can still load their hashed assets after the new index is published.
          cpSync(replacement, storyDist, { recursive: true, filter: (source) => source !== entry });
          renameSync(entry, join(storyDist, "index.html"));
        })
        .then(() => buildCatalog(storyPage.url))
        .then(() => console.log("Rebuilt the catalog."), console.error);
    }, 100);
  });
}
