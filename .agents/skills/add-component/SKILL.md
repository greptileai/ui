---
name: add-component
description: Use when adding a primitive, composite or Studio component to @greptile/ui, or adding a variant, size, side, or prop to an existing component.
---

# Adding a component or variant

Decide what the request is before writing anything:

| You need | Do |
| --- | --- |
| A new look for an existing component | Add a variant to that primitive |
| A new Base UI part or presentational element | Add a primitive |
| The same arrangement of primitives in several apps | Add a composite; confirm with the user that it recurs, or point to `ui-gaps.md` entries from two or more apps |
| A pattern for Studio's agent screens (a composer, an approval card, a tool call, run activity) | Add it to the Studio area, `src/studio/<name>/`, exported from `@greptile/ui/studio` |
| An arrangement only one app or screen needs | Write it in that app, not the library |
| Something an app already built: a `ui-local/` stand-in, or app CSS that restyles a component | Follow the `upstream` skill first, then the row it leads to |
| Behavior Base UI doesn't provide | Ask; don't hand-write it |

Don't:

- Add `DangerButton`: use `Button variant="danger"`.
- Add `DeleteProjectDialog`: the app renders ConfirmDialog with its own text.
- Write a composite that forwards every prop of its primitives instead of exposing the pattern's choices.
- Put behavior in a composite beyond wiring primitives together and simple state, such as an `open` flag.

## Steps

1. **Pick the layer.** A new Base UI part, or a new presentational element such as Badge, is a primitive: `src/primitives/<name>/`. A recurring arrangement of existing primitives, such as ConfirmDialog built from AlertDialog, is a composite: `src/composites/<name>/`. If a composite needs a look no primitive offers, add a variant to that primitive first. A pattern for Studio's agent screens goes in `src/studio/<name>/`: it builds on primitives and composites (never `@base-ui/react`), may style with tokens, is exported from `src/studio/index.ts`, and its example imports from `"@greptile/ui/studio"`.
2. **Check for overlap.** If the request names a new component that an existing one already covers (for example, a "Modal" when Dialog exists), don't create it: say which component covers it, and extend that one only if something is genuinely missing. Read the doc comment of every component in both layers, in `src/primitives/*/*.tsx` and `src/composites/*/*.tsx`. If you can't tell whether two would overlap, stop and ask.
3. **Find the parts.** For a primitive, list `node_modules/@base-ui/react/docs/react/components/` and read the doc for the part you're wrapping: Usage guidelines and Anatomy first. Then follow the `base-ui` skill. For a composite, read the doc comments and code of the primitives it assembles; it never touches Base UI.
4. **Write the doc comment** first. Start `<name>.tsx` with it, above the main export: the component itself, or `Root` for one with parts. `bun run check` fails on any other shape:

   ```tsx
   export type RootProps = BaseDialog.Root.Props;

   /**
    * What the component is for, in a sentence or two.
    *
    * Use when:
    * - a case where it fits
    *
    * Don't use when:
    * - a case another component covers: use Dialog
    *
    * @kind overlay
    */
   export function Root(props: RootProps) {
   ```

   "Don't use when:" is optional, and each of its items names the component to use instead. `@kind` is `action`, `overlay`, `input`, `feedback` or `layout`, and picks the stories step 6 requires. If the new component takes over a case another component's comment mentions, update that comment too. The comment sits directly on the export, so the props type goes above it.
5. **Write the example**, `<name>.example.tsx`: a small exported component showing the canonical usage, importing from `"@greptile/ui"` exactly as an app would. Take callbacks as props rather than inventing helpers. Start it with `"use client"` only if it uses hooks. Agents in apps copy this, so make it the usage you want everywhere.
6. **Write the stories**, `<name>.stories.tsx`: every story `requiredStories` in `scripts/component-doc.ts` lists for its kind. `Tones` and `Variants` show every tone or variant in one story. Add another story only for a prop value that changes the component's own classes or markup, such as Drawer's `side="left"`. Base UI places `side` and `align` on popups, so those get no stories.
7. **Write the component**, `<name>.tsx`. No `className` or `style` props in either layer.
   - A primitive exports its styled Base UI parts by name (`export function Root`, `export function Trigger`), like `dialog.tsx`, or one function for a single-part component, like `badge.tsx`. Each part exports its props type, named after it (`export type TriggerProps`, `BadgeProps`), and each prop it adds has a JSDoc comment with its `@default`. Accept only what the part needs: a Base UI part takes its Base UI props through `Part<...>`, minus any its styles don't support (Tabs drops `orientation`, Select drops `multiple`), and a plain element takes its own props and `children`, not the element's attributes. `Part` refuses every DOM event handler unless the part names it: a button-like part takes `Part<BaseX.Props, "onClick">`, a text control `"onChange" | "onBlur" | "onKeyDown"`, and a title, description, popup or panel takes none. Base UI's own handlers, such as `onOpenChange`, always pass. Token classes only; class maps are named `*Classes` so lint checks them. Spread props through `strip` from `src/part.ts` and set `className` after them: `<BaseDialog.Popup {...strip(props)} className="..." />`. A primitive never imports a composite.
   - A composite is a function that renders primitives, like `confirm-dialog.tsx`. It imports a primitive's parts as a namespace (`import * as AlertDialog from ...`) and never imports `@base-ui/react` (not even types: take them from the primitive, such as `AlertDialog.RootProps`). Its only classes are layout: flex, grid, gap, spacing, sizing, alignment.
   - Timing is explicit: a transition carries `ease-standard duration-standard`.
   - Icons are Phosphor, never a hand-drawn `<svg>`: `import { CheckIcon } from "@phosphor-icons/react/ssr"`, sized with a token class, `aria-hidden`, at the weight that matches the text beside it (`bold` in Checkbox and Select). The `/ssr` entry works whether or not the file has `"use client"`.
   - Tailwind's defaults (`text-sm`, `bg-gray-50`, `shadow-md`) aren't tokens, though Base UI's demos and habit reach for them. [Tailwind habits](#tailwind-habits) lists the token each one becomes.
   - Start the file with `"use client"` if it uses Base UI, hooks or context, or creates an event handler. A purely presentational component stays without it, so server components can render it directly.
8. Export it from `src/index.ts`, in its layer's group: `export { Badge, type BadgeProps } from ...` for one part, `export * as Dialog from ...` for several.
9. **Look at it.** `bun run see --story <component>/<Story>` renders one story in a headless browser and saves a screenshot to `.see/`. Check the required stories in both color schemes (add `--dark`), open each screenshot with your Read tool, and fix what looks wrong. It also lists accessibility problems.
10. Run `bun run generate`, then `bun run check`; it renders every story and fails on render errors, console errors, or serious accessibility problems. Fix what it reports. Don't loosen a rule or add a token just to make a check pass; a missing token is a design decision to raise with the user.

## Tailwind habits

The tokens in `src/theme.css` replace Tailwind's defaults. Translate what you'd usually write:

| Tailwind habit | Token |
| --- | --- |
| `text-xs` | `text-caption` (12px) |
| `text-sm`, or `text-base` for body text | `text-body` (14px) |
| `text-base` or `text-lg` for body copy or a dialog or section title | `text-title` (16px) |
| `text-xl` | `text-h3` for a subsection heading, otherwise `text-heading` (20px) |
| `text-2xl` | `text-h2` (24px) |
| `text-3xl` and up | `text-h1` (32px) |
| `font-normal`, `font-light` | `font-regular` |
| `font-bold`, `font-extrabold` | `font-semibold` |
| `text-gray-700` to `-950`, `text-black` | `text-ink` |
| `text-gray-400` to `-600` | `text-ink-muted` |
| `border-gray-200`, `divide-gray-200` | `border-line`, `divide-line` |
| `bg-white` | `bg-surface` |
| `bg-gray-50`, `hover:bg-gray-100` | `bg-surface-muted` |
| `bg-gray-100` or `-200` on a pressed control | `bg-surface-pressed` |
| `text-white` on a primary or danger background | `text-on-primary`, `text-on-danger` |
| `text-red-600`, `bg-red-600`, `border-red-500` | `text-danger`, `bg-danger`, `border-danger` |
| `bg-red-50` behind an error | `bg-danger-subtle` |
| `bg-blue-600` on the main action | `bg-primary` (ink, not blue), or `Button variant="primary"` |
| blues for information | `text-info`, `bg-info-subtle` |
| greens | `text-success`, `bg-success-subtle` |
| ambers, yellows, oranges | `text-warning`, `bg-warning-subtle` |
| `shadow-xs`, `shadow-sm` | `shadow-raised` |
| `shadow-md` and up | `shadow-overlay`, only for things that float |
| `rounded`, `rounded-xs` | `rounded-sm` |
| `rounded-2xl` and up | `rounded-xl` |
| `max-w-xs` | `max-w-3xs` or `max-w-sm` |
| `max-w-lg` | `max-w-md` or `max-w-xl` |
| `max-w-2xl` and wider | `max-w-xl`, or `max-w-page` for a page column |
| `gap-1.5`, `h-9`, `h-14`, `w-20` | the nearest step: 0, 0.5, 1 to 8 including 2.5 and 3.5, 10, 12, 16 |

These keep Tailwind's names and values: spacing steps 0, 0.5, 1 to 8 including 2.5 and 3.5, 10, 12 and 16; `rounded-sm`, `-md`, `-lg` and `-full`; `max-w-3xs`, `-sm`, `-md` and `-xl`; `font-medium` and `font-semibold`; `sm:`, `md:` and `lg:`.
