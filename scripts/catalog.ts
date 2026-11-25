#!/usr/bin/env bun
// The catalog: a local site that shows the theme's colors and type, and each component's contract, example and
// stories. `bun run catalog` builds it into .see/catalog, serves it, and rebuilds it when src/ or catalog/ changes;
// reload the page to see a change. `--build` builds it once and exits.
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, watch, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { Token } from "../catalog/types";
import { layers } from "../src/contract";
import { serve } from "../tools/harness";

const root = join(import.meta.dir, "..");
const page = join(root, ".see", "catalog");
const dist = join(page, "dist");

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

/**
 * Writes the page and its entry, then bundles it with Bun and the Tailwind plugin. Bun has no import.meta.glob, so the
 * entry imports every component's contract and stories by name, the way the story page does (tools/harness.ts).
 */
async function build(): Promise<boolean> {
  const components = layers.flatMap((layer) => {
    const dir = join(root, "src", `${layer}s`);
    return (existsSync(dir) ? readdirSync(dir).sort() : []).flatMap((id) => {
      const file = (suffix: string) => join(dir, id, `${id}.${suffix}`);
      if (!existsSync(file("contract.ts")) || !existsSync(file("stories.tsx"))) return [];
      const example = existsSync(file("example.tsx")) ? readFileSync(file("example.tsx"), "utf8").trimEnd() : "";
      return [{ id, layer, example, contract: file("contract.ts"), stories: file("stories.tsx") }];
    });
  });

  rmSync(page, { recursive: true, force: true });
  mkdirSync(page, { recursive: true });
  const from = (file: string) => JSON.stringify(relative(page, file).replace(/\.tsx?$/, ""));
  writeFileSync(
    join(page, "index.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Greptile UI</title><link rel="icon" href="data:,"><link rel="stylesheet" href="${relative(page, join(root, "catalog", "catalog.css"))}"></head><body><div id="root"></div><script type="module" src="./main.tsx"></script></body></html>`,
  );
  writeFileSync(
    join(page, "main.tsx"),
    [
      `import { renderCatalog } from ${from(join(root, "catalog", "main.tsx"))};`,
      ...components.flatMap(({ contract, stories }, i) => [
        `import contract${i} from ${from(contract)};`,
        `import * as stories${i} from ${from(stories)};`,
      ]),
      "",
      "renderCatalog(",
      "  [",
      ...components.map(
        ({ id, layer, example }, i) =>
          `    { id: ${JSON.stringify(id)}, layer: ${JSON.stringify(layer)}, contract: contract${i}, example: ${JSON.stringify(example)}, stories: stories${i} },`,
      ),
      "  ],",
      `  ${JSON.stringify(themeTokens())},`,
      ");",
      "",
    ].join("\n"),
  );

  // Only the library builds the catalog, so the plugin is a devDependency loaded here rather than at the top.
  const tailwind = (await import("bun-plugin-tailwind")).default;
  const result = await Bun.build({
    entrypoints: [join(page, "index.html")],
    outdir: dist,
    plugins: [tailwind],
    define: { "process.env.NODE_ENV": JSON.stringify("development") },
    throw: false,
  });
  if (!result.success) console.error(new AggregateError(result.logs, "Couldn't build the catalog"));
  return result.success;
}

if (!(await build())) process.exit(1);
if (process.argv.includes("--build")) {
  console.log(`Built the catalog into ${relative(root, dist)}/`);
  process.exit(0);
}

const { url } = await serve(dist);
console.log(`The catalog is at ${url}. It rebuilds when src/ or catalog/ changes; reload to see it. Ctrl-C stops it.`);

// Rebuild once a burst of changes settles, one build at a time.
let timer: ReturnType<typeof setTimeout> | undefined;
let building = Promise.resolve();
for (const dir of ["src", "catalog"]) {
  watch(join(root, dir), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      building = building.then(async () => {
        if (await build()) console.log("Rebuilt the catalog.");
      });
    }, 100);
  });
}
