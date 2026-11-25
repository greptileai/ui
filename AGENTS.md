# @greptile/ui

React components built on Base UI, for any React app on Tailwind v4 (Next.js App Router, Vite, React Router). The package ships TypeScript source. Base UI decides behavior, `tokens/` decides values, and each component's contract decides what exists and when to use it.

This is a library: installing or importing it must not change how an app behaves. The CSS apps import only adds to Tailwind. Enforcement is opt-in tooling: `greptile-ui init` and the lint preset it sets up.

## Layers

- **Primitives** (`src/primitives/`) style one Base UI part, or a plain element for presentational ones such as Badge and Alert. They may import `@base-ui/react` and other primitives, never a composite. Today: Alert, AlertDialog, Badge, Button, Checkbox, Dialog, Drawer, Field, Menu, Popover, Select, Switch, Tabs, Tooltip.
- **Composites** (`src/composites/`) assemble primitives into a pattern that recurs across apps. Each imports at least one primitive and never `@base-ui/react`, adds no styling (only layout classes: flex, grid, gap, spacing, sizing, alignment) and no behavior beyond wiring and simple state. If a composite needs a look no primitive offers, add a variant to the primitive. Lint and `scripts/check/components.ts` enforce the layer rules. Today: ConfirmDialog.
- An arrangement one app or screen needs belongs in that app, not here. The `add-component` skill opens with the table for choosing.

## Rules

- Raw values (colors, sizes, shadows, timing) exist only in `tokens/`. Components use the Tailwind classes generated from them (`DESIGN.md` lists them). No arbitrary values.
- A token may reuse a Tailwind name (`p-4`, `rounded-md`, `max-w-sm`) only with Tailwind's value; `bun run generate` fails otherwise. `src/theme.css` adds only the names Tailwind doesn't have and sets no fonts or default timing. `lint/strict.css` is Tailwind with its theme reset to the tokens; lint uses it so unknown classes fail without the app's CSS losing Tailwind's defaults.
- Components inherit the app's font. A transition states its timing: `transition ease-standard duration-standard`.
- Behavior (focus, keyboard, ARIA, portals, positioning, dismissal) comes from `@base-ui/react`, through primitives. Don't write it by hand or add another headless library.
- A component is a folder, `src/primitives/<name>/` or `src/composites/<name>/`, with `<name>.tsx`, `<name>.contract.ts`, `<name>.example.tsx` and `<name>.stories.tsx`. The folder decides the layer. Write the contract before the code.
- The example is real code: a small component showing canonical usage that imports from `"@greptile/ui"` exactly as an app would (`tsconfig.json` maps it to `src/index.ts`). `tsc` checks it, and `bun run generate` copies it into the app skill.
- Before adding a component, read every contract in both layers. Extending an existing component (a new prop value) beats adding one that overlaps.
- Components don't accept `className`, `style` or `render`. Appearance changes only through props such as `variant` and `size`. A part spreads its props through `strip` (`src/part.ts`), which drops those three even when a cast gets them past the types, and sets its own `className` after the spread.
- Components must work in React Server Components. A module that uses Base UI, hooks, context, or creates an event handler starts with `"use client"`; presentational ones (Badge, Alert) stay server-safe. A multi-part component exports its parts by name (`export function Root`) and `src/index.ts` re-exports the module as a namespace (`export * as Dialog from ...`), so a server component can render `<Dialog.Root>`. Never export an object of parts. Inside the library, import parts the same way: `import * as AlertDialog from ...`.
- Generated files: `src/theme.css`, `lint/strict.css`, the token tables in `DESIGN.md`, `skills/use-greptile-ui/components.md`. Edit their sources and run `bun run generate`.

## Skills

- `add-component`: whether a request is a variant, a primitive, a composite or app code, and the steps for each
- `base-ui`: for primitives only; how Base UI differs from Radix and shadcn, and where its docs are
- `review-ui`: what to check in a UI change

## Commands

- `bun run generate`: rebuild generated files
- `bun run see --story <component>/<Story>`: render one story from either layer, at the viewport it asks for, and save a screenshot to look at
- `bun run stories`: render every story in a headless browser; fails on a render error, a console error, or a serious accessibility problem
- `bun run check`: everything, including the stories; it must pass before you finish
