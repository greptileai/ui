# @greptile/ui

React components built on Base UI. Base UI decides behavior, `tokens/` decides values, and each component's contract decides what exists and when to use it.

## Layers

- **Primitives** style one Base UI part, or a plain element for presentational ones such as Badge and Alert. They may import `@base-ui/react` and other primitives.
- **Composites** assemble primitives into a standard pattern, such as ConfirmDialog. They import only primitives and other composites, never `@base-ui/react`, and add no styling: only layout classes (flex, grid, gap, spacing, sizing, alignment). If a composite needs a look no primitive offers, add a variant to the primitive. Lint enforces both.

## Rules

- Raw values (colors, sizes, shadows, timing) exist only in `tokens/`. Components use the Tailwind classes generated from them (`DESIGN.md` lists them). No arbitrary values.
- Behavior (focus, keyboard, ARIA, portals, positioning, dismissal) comes from `@base-ui/react`, through primitives. Don't write it by hand or add another headless library.
- A primitive is a folder `src/primitives/<name>/`, and a composite a folder `src/composites/<name>/`. Each has `<name>.tsx`, `<name>.contract.ts`, and `<name>.stories.tsx`. The folder decides the layer. Write the contract before the code.
- Before adding a component, read every contract in both layers. Extending an existing component (a new prop value) beats adding one that overlaps.
- Components don't accept `className` or `style`. Appearance changes only through props such as `variant` and `size`.
- Generated files: `src/theme.css`, the token tables in `DESIGN.md`, `skills/use-greptile-ui/components.md`, `llms.txt`. Edit their sources and run `bun run generate`.

## Skills

- `add-component`: the steps for adding a primitive or composite, or a variant or prop
- `base-ui`: how Base UI differs from Radix and shadcn, and where its docs are
- `review-ui`: what to check in a UI change

## Commands

- `bun run generate`: rebuild generated files
- `bun run see --story <component>/<Story>`: render one story from either layer and save a screenshot to look at
- `bun run check`: everything; it must pass before you finish
