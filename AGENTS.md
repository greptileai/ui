# @greptile/ui

React components built on Base UI. Base UI decides behavior, `tokens/` decides values, and each component's contract decides what exists and when to use it.

## Rules

- Raw values (colors, sizes, shadows, timing) exist only in `tokens/`. Components use the Tailwind classes generated from them (`DESIGN.md` lists them). No arbitrary values.
- Behavior (focus, keyboard, ARIA, portals, positioning, dismissal) comes from `@base-ui/react`. Don't write it by hand or add another headless library.
- A component is a folder `src/components/<name>/` with `<name>.tsx`, `<name>.contract.ts`, and `<name>.stories.tsx`. Write the contract before the code.
- Before adding a component, read every contract. Extending an existing component (a new prop value) beats adding one that overlaps.
- Components don't accept `className` or `style`. Appearance changes only through props such as `variant` and `size`.
- Generated files: `src/theme.css`, the token tables in `DESIGN.md`, `skills/use-greptile-ui/components.md`, `llms.txt`, `api/`. Edit their sources and run `bun run generate`.

## Skills

- `add-component`: the steps for adding a component, variant, or prop
- `base-ui`: how Base UI differs from Radix and shadcn, and where its docs are
- `review-ui`: what to check in a UI change

## Commands

- `bun run generate`: rebuild generated files
- `bun run see --story <component>/<Story>`: render one story and save a screenshot to look at
- `bun run check`: everything; it must pass before you finish
