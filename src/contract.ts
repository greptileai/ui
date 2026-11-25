export type Contract = {
  name: string;
  kind: Kind;
  purpose: string;
  useWhen: string[];
  avoidWhen: { when: string; use: string }[];
};

export type Kind = "action" | "overlay" | "input" | "collection" | "feedback" | "layout";

export const layers = ["composite", "primitive"] as const;
export type Layer = (typeof layers)[number];

export const requiredStories: Record<Kind, string[]> = {
  action: ["Variants", "Sizes", "Disabled", "LongLabel"],
  overlay: ["Open", "LongContent", "NarrowViewport"],
  input: ["Default", "Disabled", "Invalid", "LongLabel"],
  collection: ["Empty", "Loading", "ManyItems"],
  feedback: ["Tones", "LongMessage"],
  layout: ["Default"],
};
