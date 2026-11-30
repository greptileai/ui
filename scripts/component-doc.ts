export const layers = ["composite", "primitive", "studio"] as const;
export type Layer = (typeof layers)[number];

/** The folder under src/ that holds a layer's components: composites/, primitives/, studio/. */
export const layerDir = (layer: Layer) => (layer === "studio" ? "studio" : `${layer}s`);

/** What an app imports a layer's components from, and the file that exports them. */
export const layerEntry = (layer: Layer) =>
  layer === "studio" ? { module: "@greptile/ui/studio", index: "src/studio/index.ts" } : { module: "@greptile/ui", index: "src/index.ts" };

export type Kind = "action" | "overlay" | "input" | "feedback" | "layout";

export const requiredStories: Record<Kind, string[]> = {
  action: ["Variants", "Sizes", "Disabled", "LongLabel"],
  overlay: ["Open", "LongContent", "NarrowViewport"],
  input: ["Default", "Disabled", "Invalid", "LongLabel"],
  feedback: ["Tones", "LongMessage"],
  layout: ["Default"],
};

export type ComponentDoc = {
  purpose: string;
  useWhen: string[];
  avoidWhen: { when: string; use: string }[];
  kind: Kind;
};

/** `confirm-dialog` is `ConfirmDialog`. */
export const componentName = (folder: string) => folder.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase());

/**
 * Reads the comment above a component's main export: the function named after the component, or `Root` for one with
 * parts. It must hold, in order and separated by blank lines: what the component is for, a "Use when:" list, an
 * optional "Don't use when:" list whose items end in ": use <Component>", and `@kind`.
 */
export function readDoc(source: string, name: string): ComponentDoc | { problem: string } {
  const main = new RegExp(`export function ${name}\\b`).test(source) ? name : "Root";
  const comment = new RegExp(`/\\*\\*((?:(?!\\*/)[\\s\\S])*)\\*/\\s*export function ${main}\\b`).exec(source)?.[1];
  if (comment === undefined) return { problem: `has no comment above ${main} saying when to use it` };
  const fail = (what: string) => ({ problem: `the comment above ${main} ${what}` });
  const blocks = comment
    .split("\n")
    .map((line) => line.replace(/^\s*\*? ?/, "").trimEnd())
    .join("\n")
    .trim()
    .split(/\n{2,}/);

  const kind = /^@kind (\w+)$/.exec(blocks.pop() ?? "")?.[1];
  if (!kind || !(kind in requiredStories)) return fail(`must end with @kind and one of: ${Object.keys(requiredStories).join(", ")}`);
  const [purpose, useBlock, avoidBlock, ...extra] = blocks;
  if (!purpose || /^(?:Use when|Don't use when):/.test(purpose)) return fail("must start with what the component is for");
  const useWhen = list(useBlock, "Use when:");
  if (!useWhen) return fail('has no "Use when:" list');
  const avoidItems = avoidBlock === undefined ? [] : list(avoidBlock, "Don't use when:");
  if (!avoidItems || extra.length) return fail('may hold only the purpose, "Use when:", "Don\'t use when:" and @kind');
  const avoidWhen = [];
  for (const item of avoidItems) {
    const [, when, use] = /^(.+): use ([A-Z]\w*)$/.exec(item) ?? [];
    if (!when || !use) return fail(`has a "Don't use when:" item that doesn't end in ": use <Component>": ${item}`);
    avoidWhen.push({ when, use });
  }
  return { purpose: purpose.replace(/\n/g, " "), useWhen, avoidWhen, kind: kind as Kind };
}

/** The items of a `- ` list under `heading`; a line that doesn't start with `- ` continues the item above it. */
function list(block: string | undefined, heading: string): string[] | undefined {
  const [first, ...lines] = (block ?? "").split("\n");
  if (first !== heading || !lines[0]?.startsWith("- ")) return undefined;
  const items: string[] = [];
  for (const line of lines) {
    if (line.startsWith("- ")) items.push(line.slice(2));
    else items[items.length - 1] += ` ${line.trim()}`;
  }
  return items;
}
