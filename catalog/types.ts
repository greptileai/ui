import type { Contract, Layer } from "../src/contract";

/** What the catalog page renders: data.json, which scripts/catalog.ts writes next to the build. */
export type CatalogData = {
  /** The story page that `see` and `stories` use. It renders `?story=<component>/<Story>`. */
  storyPage: string;
  components: CatalogComponent[];
  tokens: Token[];
};

export type CatalogComponent = {
  id: string;
  layer: Layer;
  contract: Contract;
  example: string;
  stories: { name: string; viewport: "desktop" | "mobile" }[];
};

/** One variable src/theme.css sets, with the comment written after it. */
export type Token = { name: string; value: string; note?: string };
