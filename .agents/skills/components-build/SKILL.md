---
name: components-build
description: Use when someone cites components.build, or when designing or reviewing a component's API, types, composition, state, styling, data attributes, accessibility or docs in @greptile/ui. The spec is written for components apps can restyle and extend, and this library exists to prevent that. Says what to take from the spec, and which of its escape hatches the library refuses.
---

# components.build, applied here

[components.build](https://www.components.build) is an open spec for building UI components, by Hayden Bleasel and shadcn. Its pages are `content/docs/*.mdx` in github.com/vercel/components.build.

**The spec and this library want opposite things.** The spec is written for components anyone can restyle and extend: a `className` on every part, every native attribute passed through, `asChild` to swap the element, `data-slot` so parents can restyle children, and source you copy in and edit. Those are escape hatches, and agents take them: given one, they restyle and reshape components in each app until no two apps match. This library exists to close them. Take the spec's structure, accessibility, naming and docs. Never use it as a reason to let apps change how a component looks or what it renders.

When the spec seems to call for loosening a guardrail, the answer is decided in the library:

- a new prop value or variant on the component (the `add-component` skill)
- a new part or component
- until then, a gap in the app's `ui-gaps.md`

It is never a way for apps to pass in classes, styles, elements or markup. Changing anything in [Escape hatches the library refuses](#escape-hatches-the-library-refuses) changes AGENTS.md, and that's the user's call.

## The spec's principles

| Principle | Here |
| --- | --- |
| Composability and reusability | Yes, through parts the library defines (`Root`, `Trigger`, `Content`). Apps arrange parts; they don't replace them. |
| Accessible by default | Yes. Base UI provides the behavior; the library owns visible focus, contrast and labels. |
| Customizability and theming: restyle anything through `className`, CSS variables or style props | **No.** Appearance changes only through props the library defines (`variant`, `size`, `tone`, `side`). The theme is `src/theme.css`, the same in every app, and `ui:check` fails an app that redefines a token. |
| Lightweight and performant | Yes. The dependencies are Base UI and Phosphor's icons. |
| Transparency and code ownership: copy components into your app and edit them | Only the transparency. The package ships readable source, but apps don't copy, fork or edit components. A change goes into the library, so every app gets it. |
| Well-documented | Yes: doc comments, examples and stories. |

## Terms

| The spec's term | Here |
| --- | --- |
| Primitive: headless, behavior and accessibility only | Base UI. Only `src/primitives/` imports it. |
| Component: styled and reusable | Our primitives: styled Base UI parts, and presentational elements such as Badge |
| Pattern: a composition that solves a recurring problem, such as confirming a destructive action | Our composites, such as ConfirmDialog |
| Block, page, template | App code: the app's own components and pages, built from ours and held to `ui:check` |
| Utility | `src/part.ts` (`strip`, `Part`) and `src/cx.ts` |

Our "primitive" is the spec's "component". Translate when you read the spec.

## What to take from the spec

**Composition.** Split a component into parts instead of taking a `data` array or a dozen props. Name the parts as the spec and Base UI do: `Root`, `Trigger`, `Content`, `Title`, `Description`, `Footer`, `Close`, `Item`. A multi-part component exports its parts by name, and `src/index.ts` re-exports the module as a namespace.

**Types.** Every part exports `<Part>Props` (`Dialog.ContentProps`, `BadgeProps`) above itself and its doc comment, and each prop it adds has a JSDoc comment with its `@default`. The component check fails a part without its exported type. The type names what a part accepts; it never widens it.

**State.** Base UI parts already work controlled or uncontrolled: `open`, `defaultOpen` and `onOpenChange`; `value`, `defaultValue` and `onValueChange`; `checked`, `defaultChecked` and `onCheckedChange`. Primitives pass them through. A composite exposes only the ones its pattern needs, as ConfirmDialog does with `open`, `defaultOpen` and `onOpenChange`. Base UI's change handlers take a second argument, `eventDetails`.

**Accessibility.** Base UI implements the keyboard maps, focus trapping and focus return, roles and ARIA states the spec writes out by hand, following the WAI-ARIA Authoring Practices. Don't write the spec's `onKeyDown` menus, focus traps or roving tab index. The library still owns:

- A visible focus state on everything focusable: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus`. Base UI moves focus but doesn't draw it. An outline, not a ring: its offset gap is see-through, so it shows whatever is behind the control in either scheme, where a ring's offset is a fill color.
- Contrast: 4.5:1 for text, and 3:1 for a control's boundary and other non-text marks people need to see (WCAG 1.4.3 and 1.4.11). Check a new color pairing before using it.
- Labels: Checkbox and Switch require `label`; Field and Select have `Label` parts. An icon-only Button needs an `aria-label`, and a Tooltip with the same text.
- Announcements: Alert's `live` sets `role="status"`, or `role="alert"` for the `danger` tone.
- A disabled button people can still reach: Base UI's `focusableWhenDisabled` keeps it focusable.

**Design tokens.** Tokens have semantic names, as the spec asks: `surface`, `ink`, `primary` and `on-primary` do the job of its `background`, `foreground`, `primary` and `primary-foreground`. Values go straight into `@theme` in `src/theme.css`. The spec maps `:root` variables through `@theme inline` so apps can swap them; here apps can't, so that indirection isn't used.

**Data attributes.** In a primitive's classes, style state through the attributes Base UI sets, with Tailwind v4's data variants: `data-open:`, `data-closed:`, `data-checked:`, `data-disabled:`, `data-highlighted:`, `data-active:`, `data-popup-open:`, `data-invalid:`, `data-placeholder:`, `data-starting-style:`, `data-ending-style:`. Each part's attributes are listed in its doc in `node_modules/@base-ui/react/docs/react/components/`. For a state Base UI doesn't expose, set a `data-*` attribute on the part yourself and style it the same way.

**Docs.** The spec's documentation sections are things each component already has. The doc comment on its main export is the overview and says when to use it. The example is the demo code, and it typechecks. The stories show variants, states, long content and narrow screens, and `bun run stories` renders them. The exported props types and their JSDoc are the props reference, which apps see when they hover a prop. The README covers installation. `bun run generate` lists every component and its purpose in the `components.md` apps read.

**Distribution.** The spec warns that Tailwind doesn't scan `node_modules`. `src/theme.css` registers the components with `@source "./"`, so importing the theme is enough. Next.js needs `transpilePackages` (README).

## Escape hatches the library refuses

| The spec | Here | Why |
| --- | --- | --- |
| `className` on every component, merged last with `cn()` (`clsx` and `tailwind-merge`) so the caller's classes win | No `className`, `style` or `render`. `strip()` drops them even when a cast gets them past the types. | This is the escape hatch: given `className`, agents restyle components in each app. A look the library lacks becomes a variant here. |
| Every component accepts all of its element's native attributes | A part accepts what it needs. A Base UI part takes Base UI's props minus `className`, `style`, `render`, options its styles don't support (Tabs has no `orientation`, Select no `multiple`), DOM event handlers it doesn't name, and `role`, `tabIndex`, `title`, `hidden`, `inert`, `autoFocus`, `contentEditable`, `draggable` and `dangerouslySetInnerHTML`. A plain part such as Badge, the Alert parts or a `Footer` takes only its own props and `children`. | Each extra prop is a way to misuse the part, such as an `onClick` that makes a Title clickable or a `title` used as a tooltip, and lint's accessibility rules only see plain HTML elements, not components. |
| Spread props last so the caller's win | Spread `strip(props)` first, then set `className` | So nothing passed in can override the part's own classes. The component check enforces the order. |
| `asChild` with Radix `Slot`, or an `as` prop, to change the element | Base UI's `render` prop, used only inside primitives (`<BaseDialog.Trigger render={<Button />} />`) and stripped from what apps pass | The element a part renders is the library's choice. An app that needs another element, such as a link that looks like a button, is asking for a new part or prop. |
| Each component wraps one element, so callers can style and restructure each layer | Some parts bundle fixed structure: `Dialog.Content` is Portal, Backdrop, Viewport and Popup; Checkbox is a label around the control | Apps can't assemble or rearrange them wrong. |
| `data-slot` on every part, so parents and global CSS can restyle children | Not used | Its purpose is styling a component from outside. The selectors it needs, such as `[&_[data-slot=card-title]]:`, are arbitrary variants, which lint rejects. |
| Theming through CSS variables apps override | One theme, `src/theme.css` | `ui:check` fails app CSS that redefines a token, a `tailwind.config`, or tokens of the app's own. |
| Registries, marketplaces and `shadcn add`: copy components in and own them | Apps install the package | Copies get edited and drift. A fix made in the library reaches every app. |

## Done differently here

These aren't escape hatches. Some are Radix or shadcn conventions, some predate Tailwind v4 or React 19, and some are style choices.

| The spec | Here | Why |
| --- | --- | --- |
| CVA for variants | A `*Classes` object keyed by the prop: `variantClasses[variant]` | Same result with no dependency, and lint reads the classes. |
| Extract repeated classes, such as a focus ring, into shared constants | Repeat them in each file | Lint only reads a class `const` declared in the file that uses it; an imported one fails `greptile-ui/class-source`. |
| `forwardRef` to pass refs through | Nothing to do | In React 19, `ref` is a prop. Base UI's props include it, and spreading `strip(props)` passes it on. |
| `data-state="open"`, styled with `data-[state=open]:` | `data-open` and `data-closed`, and the other attributes above | `data-state` is Radix's convention. `data-[...]` is an arbitrary variant, which lint rejects. |
| `theme.extend.data` in `tailwind.config.js` for state shorthands | Not needed | Tailwind v4 has data variants built in, and the theme is CSS (`@theme`). |
| `animate-in` and `animate-out` from `tw-animate-css` | `transition ease-standard duration-standard` with `data-starting-style:` and `data-ending-style:` | That's how Base UI animates parts in and out; see the `base-ui` skill. |
| `@radix-ui/react-use-controllable-state` | Base UI's controlled and uncontrolled props | Base UI already handles both, and lint rejects Radix imports. |
| Hand-written keyboard handling, focus traps and ARIA wiring | Base UI | Behavior comes from Base UI, through primitives. |
| Touch targets of at least 44px | Buttons and inputs are 28 to 32px tall | These are dense desktop work tools (DESIGN.md). Meet WCAG 2.2's AA minimum instead (2.5.8): a target is at least 24 by 24px, or has enough space around it that 24px circles centered on it and its neighbors don't overlap. A clickable label counts as part of the target. |
| A docs site with install tabs, a features list and a changelog per component | Doc comments, examples, the generated `components.md`, the README and git history | The readers are coding agents in apps. |
