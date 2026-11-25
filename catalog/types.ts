import type { Guide, Layer } from "../src/guide";

export type CatalogData = {
  storyPage: string;
  components: CatalogComponent[];
  tokens: Token[];
};

export type CatalogComponent = {
  id: string;
  layer: Layer;
  guide: Guide;
  example: string;
  stories: { name: string; viewport: "desktop" | "mobile" }[];
};

export type Token = { name: string; value: string; note?: string };
