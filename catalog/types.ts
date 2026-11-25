import type { Contract, Layer } from "../src/contract";

/** One component, as scripts/catalog.ts finds it: its folder, layer, contract, example source and stories module. */
export type CatalogComponent = {
  id: string;
  layer: Layer;
  contract: Contract;
  example: string;
  stories: Record<string, unknown>;
};

/** One variable src/theme.css sets, with the comment written after it. */
export type Token = { name: string; value: string; note?: string };
