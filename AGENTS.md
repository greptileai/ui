# @greptile/ui

React components built on Base UI, for any React app on Tailwind v4 (Next.js App Router, Vite, React Router). The package ships TypeScript source. Base UI decides behavior, `src/theme.css` decides values, and each component's doc comment says when to use it and what to use instead.

Installing the library changes nothing on its own. The CSS apps import, `src/theme.css`, is the app's theme: it sets every token (colors, type, spacing, radius, widths, breakpoints, shadows, motion and font), including names Tailwind also has, so components look the same in every app. Enforcement is opt-in tooling: `greptile-ui init` and the lint preset and checks it sets up.

## Layers

- **Primitives** (`src/primitives/`) style one Base UI part, or a plain element for presentational ones such as Badge and Alert. They may import `@base-ui/react` and other primitives, never a composite.
- **Composites** (`src/composites/`) assemble primitives into a pattern that recurs across apps. Each imports at least one primitive and never `@base-ui/react`, adds no styling (only layout classes: flex, grid, gap, spacing, sizing, alignment) and no behavior beyond wiring and simple state. If a composite needs a look no primitive offers, add a variant to the primitive. Lint and `scripts/check/components.ts` enforce the layer rules.
- **Studio** (`src/studio/`) holds Studio's agent patterns (composers, approvals, tool calls, run activity): the kind of set AI Elements is beside shadcn's components. Apps import them from `@greptile/ui/studio`, never from `@greptile/ui`, and other apps don't use them. They build on primitives and composites, never `@base-ui/react`, and may style with tokens. The library proper never imports from `src/studio/`. A Studio component that a second app needs moves into the library proper. Lint and `scripts/check/components.ts` enforce it.
- Every component and what it's for is listed in `skills/use-greptile-ui/components.md`, generated from the doc comments. Don't list components by hand elsewhere: the list goes stale and every new component conflicts with it.
- An arrangement one app or screen needs belongs in that app, not here. The `add-component` skill opens with the table for choosing.

## Rules

- Raw values (colors, sizes, shadows, timing, fonts) exist only in `src/theme.css`, written by hand, each token with a short comment on what it's for. Components use the classes Tailwind makes from them. No arbitrary values. The exception is a value Base UI takes as a JavaScript number, such as a hover delay or a popup's offset: it lives in `src/constants.ts`, one constant per job, shared by every component that needs it, never a number repeated in a component.
- `src/theme.css` sets every token explicitly, including names Tailwind's default theme also has (`p-4`, `rounded-md`, `max-w-sm`); nothing is left to Tailwind's defaults. Sizes that scale with the root font are rem: text, spacing, radius, widths, breakpoints. Hairlines and shadow offsets may be px.
- Every color in `src/theme.css` works in both color schemes: it's `light-dark(light, dark)`, or one value for a color that stays the same, such as `highlight` and the `brand-*` colors. So components work in both without knowing about them: no `dark:` classes, and no colors picked per scheme. Apps set the scheme on `<html>` only. Shadows and highlights use `shadow` and `highlight`, which stay dark and light in both schemes. Focus is an outline with a see-through gap: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus`. `bun run check` audits every story in both schemes, including every button label's contrast at rest and pressed, measured from pixels because axe can't read a gradient fill; `bun run see --dark` shows one in dark.
- `lint/strict.css` is Tailwind's preflight and utilities without its default theme, then `src/theme.css`. Lint uses it, so a class that isn't a token fails though Tailwind's defaults still work at runtime.
- Components inherit the theme's font from the page. A transition states its timing: `transition ease-standard duration-standard`.
- Behavior (focus, keyboard, ARIA, portals, positioning, dismissal) comes from `@base-ui/react`, through primitives. Don't write it by hand or add another headless library. Lint rejects finding elements, walking the DOM, calling `focus()` and adding event listeners in component code. When Base UI can't do something, even something a review asks for, stop and ask the user; don't build it by hand. An exception the user approves is named in `.oxlintrc.json`.
- A component that navigates renders its links with `Link` from `src/link.tsx` (`<Link href=…>`, or a Base UI part's `render={<Link href=… />}`), never a bare `<a href>`, so the app's router handles the click. Apps register their link component once with `LinkProvider`.
- Icons come from Phosphor (`@phosphor-icons/react`), imported from `@phosphor-icons/react/ssr` by their `Icon` names (`import { CheckIcon } from "@phosphor-icons/react/ssr"`). That entry's icons use no React context, so they work in server-safe modules and client ones alike; the package root reads a context, which a server component can't import. An icon takes its size from a token class (`size-4`), keeps `currentColor`, is `aria-hidden` (an icon-only control is named by its `aria-label`), and has the weight that matches the text beside it: Checkbox and Select use `bold`. Components don't draw their own SVG icons.
- A component is a folder, `src/primitives/<name>/`, `src/composites/<name>/` or `src/studio/<name>/`, with `<name>.tsx`, `<name>.example.tsx` and `<name>.stories.tsx`. The folder decides the layer. A Studio example imports from `"@greptile/ui/studio"` (and `"@greptile/ui"` for the rest). Code that components share lives in one of their folders and follows every rule here; `bun run check` scans each module in a folder, not only `<name>.tsx`.
- The doc comment sits above the component's main export: the component itself, or `Root` for one with parts. It says what the component is for, then a "Use when:" list, an optional "Don't use when:" list whose items end in ": use <Component>", and `@kind`. `bun run check` enforces the format. Write it before the code.
- The example is real code: a small component showing canonical usage that imports from `"@greptile/ui"` exactly as an app would (`tsconfig.json` maps it to `src/index.ts`). `tsc` checks it, and `bun run generate` copies it into the app skill.
- Before adding a component, read the doc comment of every component in both layers. Extending an existing component (a new prop value) beats adding one that overlaps.
- Components don't accept `className`, `style` or `render`. Appearance changes only through props such as `variant` and `size`. A part spreads its props through `strip` (`src/part.ts`), which drops those three even when a cast gets them past the types, and sets its own `className` after the spread.
- Nor do they accept what would change their behavior: DOM event handlers a part doesn't need (an `onClick` on a Title), or `role`, `tabIndex`, `title`, `hidden`, `inert`, `autoFocus`, `contentEditable`, `draggable` and `dangerouslySetInnerHTML`. `Part<T, Handlers>` types them as `never`, so they fail when spread in too, and a part names the handlers it takes: `Part<BaseButton.Props, "onClick">`. `scripts/check/props.ts` typechecks cases that prove it.
- Components must work in React Server Components. A module that uses Base UI, hooks, context, or creates an event handler starts with `"use client"`; presentational ones (Badge, Alert) stay server-safe. A multi-part component exports its parts by name (`export function Root`) and `src/index.ts` re-exports the module as a namespace (`export * as Dialog from ...`), so a server component can render `<Dialog.Root>`. Never export an object of parts. Inside the library, import parts the same way: `import * as AlertDialog from ...`.
- Every part exports its props type, named after it: `export type ContentProps`, which apps use as `Dialog.ContentProps`, or `BadgeProps` for a one-part component. It goes above the part and its doc comment. Each prop a part adds has a JSDoc comment with its `@default`. The type names what the part accepts; it never widens it.
- `skills/use-greptile-ui/components.md` is generated from the doc comments. Edit those and run `bun run generate`.

## Skills

- `add-component`: whether a request is a variant, a primitive, a composite or app code, and the steps for each
- `base-ui`: for primitives only; how Base UI differs from Radix and shadcn, and where its docs are
- `review-ui`: what to check in a UI change
- `components-build`: what to take from the components.build spec, and which of its escape hatches the library refuses

## Commands

- `bun run generate`: rebuild `skills/use-greptile-ui/components.md`
- `bun run see --story <component>/<Story>`: render one story from either layer, at the viewport it asks for, and save a screenshot to look at; `--dark` renders it in the dark color scheme
- `bun run stories`: render every story in a headless browser; fails on a render error, a console error, or a serious accessibility problem
- `bun run check`: everything, including the stories; it must pass before you finish
