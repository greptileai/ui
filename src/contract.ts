/** What a component is for. One per component folder; read by agents and by the checks. */
export type Contract = {
  name: string;
  kind: Kind;
  /** One sentence: what job this component does. */
  purpose: string;
  useWhen: string[];
  /** Each case names the existing component to use instead. */
  avoidWhen: { when: string; use: string }[];
  /** The canonical usage. Agents copy this. */
  example: string;
};

export type Kind = "action" | "overlay" | "input" | "collection" | "feedback" | "layout";

/** Story exports every component of a kind must have. */
export const requiredStories: Record<Kind, string[]> = {
  action: ["Variants", "Sizes", "Disabled", "LongLabel"],
  overlay: ["Open", "LongContent", "NarrowViewport"],
  input: ["Default", "Disabled", "Invalid", "LongLabel"],
  collection: ["Empty", "Loading", "ManyItems"],
  feedback: ["Tones", "LongMessage"],
  layout: ["Default"],
};
