---
name: add-component
description: Use when adding a primitive or composite to @greptile/ui, or adding a variant, size, side, or prop to an existing component.
---

# Adding a component or variant

1. **Pick the layer.** A new Base UI part, or a new presentational element such as Badge, is a primitive: `src/primitives/<name>/`. A recurring arrangement of existing primitives, such as ConfirmDialog built from AlertDialog, is a composite: `src/composites/<name>/`. A composite must be a pattern that recurs across apps, not one screen's layout. If it needs a look no primitive offers, add a variant to that primitive first.
2. **Check for overlap.** If the request names a new component that an existing contract already covers (for example, a "Modal" when Dialog exists), don't create it: say which component covers it, and extend that one only if something is genuinely missing. Read every contract in both layers, `src/primitives/*/*.contract.ts` and `src/composites/*/*.contract.ts`. If an existing component's purpose covers the need, extend that component (a new prop value, a story, a contract update) instead of adding a new one. If you can't tell whether two would overlap, stop and ask.
3. **Find the parts.** For a primitive, list `node_modules/@base-ui/react/docs/react/components/` and read the doc for the part you're wrapping: Usage guidelines and Anatomy first. Then follow the `base-ui` skill. For a composite, read the contracts and code of the primitives it assembles.
4. **Write the contract**, `<name>.contract.ts`: purpose, useWhen, and avoidWhen (each naming the component to use instead). If the new component takes over a case another component's contract mentions, update that contract too.
5. **Write the example**, `<name>.example.tsx`: a small exported component showing the canonical usage, importing from `"@greptile/ui"` exactly as an app would. Take callbacks as props rather than inventing helpers. Start it with `"use client"` only if it uses hooks. Agents in apps copy this, so make it the usage you want everywhere.
6. **Write the stories**, `<name>.stories.tsx`: every story `requiredStories` in `src/contract.ts` lists for its kind, plus one per variant.
7. **Write the component**, `<name>.tsx`. No `className` or `style` props in either layer.
   - A primitive exports its styled Base UI parts by name (`export function Root`, `export function Trigger`), like `dialog.tsx`, or one function for a single-part component, like `badge.tsx`. Token classes only; class maps are named `*Classes` so lint checks them. Spread props first and set `className` after them.
   - A composite is a function that renders primitives, like `confirm-dialog.tsx`. It imports a primitive's parts as a namespace (`import * as AlertDialog from ...`) and never imports `@base-ui/react` (not even types: take them from the primitive, such as `Parameters<typeof AlertDialog.Root>[0]`). Its only classes are layout: flex, grid, gap, spacing, sizing, alignment.
   - Start the file with `"use client"` if it uses Base UI, hooks or context, or creates an event handler. A purely presentational component stays without it, so server components can render it directly.
8. Export it from `src/index.ts`, in its layer's group: `export { Badge, type BadgeProps } from ...` for one part, `export * as Dialog from ...` for several.
9. **Look at it.** `bun run see --story <component>/<Story>` renders one story in a headless browser and saves a screenshot to `.see/`. Check the required stories, open each screenshot with your Read tool, and fix what looks wrong. It also lists accessibility problems.
10. Run `bun run generate`, then `bun run check`; it renders every story and fails on render errors, console errors, or serious accessibility problems. Fix what it reports. Don't loosen a rule or add a token just to make a check pass; a missing token is a design decision to raise with the user.
