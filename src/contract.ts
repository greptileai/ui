/**
 * What a component is for. One per component folder; read by agents and by the checks.
 * The canonical usage lives next to it in `<name>.example.tsx`, as code that typechecks.
 */
export type Contract = {
  name: string;
  kind: Kind;
  /** One sentence: what job this component does. */
  purpose: string;
  useWhen: string[];
  /** Each case names the existing component to use instead. */
  avoidWhen: { when: string; use: string }[];
};

export type Kind = "action" | "overlay" | "input" | "collection" | "feedback" | "layout";

/**
 * A component's layer is the folder it lives in, `src/<layer>s/<name>/`. Primitives style Base UI parts;
 * composites assemble primitives into a standard pattern. Composites come first: prefer one when it fits.
 */
export const layers = ["composite", "primitive"] as const;
export type Layer = (typeof layers)[number];

/** Story exports every component of a kind must have. */
export const requiredStories: Record<Kind, string[]> = {
  action: ["Variants", "Sizes", "Disabled", "LongLabel"],
  overlay: ["Open", "LongContent", "NarrowViewport"],
  input: ["Default", "Disabled", "Invalid", "LongLabel"],
  collection: ["Empty", "Loading", "ManyItems"],
  feedback: ["Tones", "LongMessage"],
  layout: ["Default"],
};
