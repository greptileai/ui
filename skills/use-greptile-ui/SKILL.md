---
name: use-greptile-ui
description: Use when building or changing UI in an app that depends on @greptile/ui, such as pages, dialogs, panels, menus, forms, buttons, notifications, or styling. Lists what components exist, when to use each, and what to do when none fits.
---

# Building UI with @greptile/ui

1. **Pick a component.** Read [components.md](components.md), the list of components and what each is for. Before you use one, open its `.tsx` file in `node_modules/@greptile/ui/` and read the comment above it. Choose by "Use when", and read "Don't use when" before you commit, because it names the right neighbor. Prefer a composite when one fits, such as ConfirmDialog to confirm a delete: it's the standard pattern, already assembled. Build from primitives only when no composite fits. Each component's `.example.tsx` is the usage to copy.
2. **Use it as it is.** Import from `@greptile/ui`. Components in the list's "Studio only" section come from `@greptile/ui/studio` and are only for the Studio app; don't use them elsewhere. Components don't take `className` or `style`; change them only through their props (`variant`, `size`, `tone`, `side`).
3. **Compose them into the app's own components.** A `ProjectRow` that arranges a Badge, a Menu and some text, or a `DeleteProjectButton` that renders ConfirmDialog with the app's wording, is normal app code: put it with the app's components. It isn't a gap and doesn't go in `ui-local/`. When your component passes a value on to one of ours, such as a status's tone, type it with the library's props types (`BadgeProps["tone"]`, `Dialog.ContentProps["size"]`) instead of retyping the options.
   - Ours refuse event handlers they don't need, and `role`, `tabIndex`, `title` and `autoFocus`, even spread in from your component's props. To make something clickable, use a Button or a Menu item; to label a control on hover, use a Tooltip.
4. **Server components** (Next.js App Router): a server component can import and render any component, including parts such as `<Dialog.Root>`. Anything you pass a function to (`onClick`, `onConfirm`, `onOpenChange`, `onCheckedChange`) must be rendered from a client component, a file that starts with `"use client"`.
   - **Links:** register the router's link component once, in a client component near the root, or the library's links (sidebar items, breadcrumbs, link previews) are plain `<a>` elements that reload the page. Next.js: `<LinkProvider link={Link}>` with `Link` from `next/link`. React Router, whose `Link` takes `to`: define the adapter once at module scope, `const AppLink = ({ href, ...props }: LinkComponentProps) => <Link to={href} {...props} />`, and pass `<LinkProvider link={AppLink}>`. An inline arrow would be a new component on every render, so React would remount every library link and drop its focus.
5. **Page structure is yours.** Plain HTML (`main`, `header`, `section`, `ul`, `li`, `dl`, `p`, headings, and a `button` for a clickable row) styled with classes is fine. Don't re-create what a component does: menus, dialogs, popovers, tooltips, selects, switches, checkboxes, tabs, notifications.
   - Icons come from Phosphor, as in the library's components: `greptile-ui init` adds `@phosphor-icons/react` to the app at the version `@greptile/ui` uses. Import glyphs by their `Icon` names from `@phosphor-icons/react/ssr` and pass them to `Icon` from `@greptile/ui` (`<Icon icon={PushPinIcon} size="md" />`). The wrapper uses a token size, inherits the text color by default, and hides the glyph from screen readers; name an icon-only Button with `aria-label`. When migrating, use `size="inherit"` for a bare glyph without size classes and `shrink={false}` only where it had `shrink-0`. Pick a weight that matches the text beside it. Don't draw SVG icons by hand.
6. **Style your own markup with Tailwind, and leave ours alone.** Any Tailwind class is fine in the app's markup: its scales (`text-sm`, `max-w-3xl`, `px-2.5`), colors (`bg-gray-50`), effects, and arbitrary values (`max-w-[46rem]`). The tokens in `node_modules/@greptile/ui/src/theme.css` are the library's look, each with a comment saying what it's for. Prefer a token where one fits, so the page matches the components; [Tailwind habits](#tailwind-habits) below names the token for common Tailwind classes. Token colors switch with the page's color scheme, and Tailwind's palette doesn't. Where the theme sets a name Tailwind also has, the theme's value wins: `rounded-xl` is 18px, not 12px. For a visual effect (fill, gradient, glow, shadow, tint), look at what the library's components use for the same job and reuse its token.
   - Lint rejects classes that can restyle a library component from outside: `!` overrides, `*:` and `**:`, arbitrary variants with a combinator (`[&_svg]:`, `[&>*]:`, `[&+p]:`), and arbitrary properties that set a theme variable (`[--color-primary:red]`). It also rejects unknown classes, such as a typo.
   - `className` is a string, a template, `cx`/`cn`/`clsx` of those, a `const className` or `const *Classes` written in place, or a lookup into a `*Classes` object of strings. A parameter or destructured value doesn't count, whatever its name: in `.map((className) => ...)`, look the classes up in a `*Classes` const instead.
   - `style` may set only CSS variables, such as `style={{ "--progress": "40%" }}`.
   - Use the library's controls, not a bare `<input>`, `<select>`, `<textarea>` or `<dialog>`. `<input type="hidden">` is fine anywhere.
   - Dark mode is the page's job, not the component's. Every color token works in both schemes: put `scheme-dark` on `<html>` (or `scheme-light-dark` to follow the system). Only on `<html>`: popups open at the end of the page and follow its scheme, not a section's. Don't write `dark:` classes or pick colors per scheme.
   - Don't define tokens. The theme is `@greptile/ui/theme.css`: the app's CSS doesn't set its token names (`--color-primary`, `--radius-md`, `--font-sans`), which would restyle the components, or add tokens of its own (`--color-brand` in `@theme`, a `tailwind.config.*`, `@config`). `ui:check` fails on all of these. A missing token is a request to the library: record it in `ui-gaps.md`.
   - **Status-screen gradients are an exception.** Set `--screen-gradient-tint` on `:root` in the app's stylesheet, unlayered or in a layer after `base`, to retint all status glows. Use `light-dark(light, dark)` to keep distinct tints. For more control, override individual `--screen-gradient-*` tokens the screen uses. Omit these declarations to use the library defaults.
7. **When the library can't do it** (no component for the job, or one lacks a variant you need):
   - Build the smallest version you need in the app's stand-in folder: `src/ui-local/<name>.tsx`, or `ui-local/<name>.tsx` at the root in an app without `src/` (a Next.js app with `app/` at the root). It's the only place the app may import `@base-ui/react` or render `<input type="file">`; token classes still apply.
   - Add an entry to `ui-gaps.md` that names the file by its full path, such as `src/ui-local/toast.tsx`: what it does, where it's used, which components you ruled out and why, and the library component it should become.
   - Record compromises too: if a library limit made you change what the user asked for, or a token you needed is missing, add that to `ui-gaps.md`.
8. **Look at it.** With the app running (`bun run dev`), run `bun run ui:see`: it opens the app in a headless browser and saves a screenshot to `.see/`. Pass `--url` for another address or page (or `--dist <dir>` to serve an SPA's existing build), `--click "<button text>"` (repeatable) to open menus, dialogs, or panels first, and `--mobile` for a phone-width view. Open the screenshot with your Read tool and fix anything that looks wrong: spacing, alignment, clipped text, missing states. Fix any serious accessibility problems it lists.
9. **Don't switch checks off.** `oxlint-disable`, `eslint-disable`, `@ts-ignore`, `@ts-nocheck` and `@ts-expect-error` comments fail `ui:check`, in any source file. Fix the cause, or record the gap.
10. Run `bun run ui:check` and the app's own checks before you finish. They must pass.

## Tailwind habits

Tailwind's own classes work in the app's markup. To match the library's components, use the token instead:

For Appearance, set `--ui-text-scale` on `html` to `1` (default), `calc(13 / 12)`, `calc(14 / 12)`, `calc(15 / 12)`, `calc(16 / 12)` or `calc(18 / 12)`. Leave the root font size to the browser. Text tokens apply Appearance on top of their rem sizes; the product Switcher (`1rem`) and the rem bounds for section labels, micro text, and footer icons and avatars follow the root font without applying the Appearance scale to those bounds.

For a sidebar account footer, use `min-h-7 py-1 text-sidebar` on the account trigger, `size-sidebar-footer-avatar` on its avatar, and `size-sidebar-footer-icon` on Settings or music icons inside `min-h-7 min-w-7` controls.

| Tailwind habit | Token |
| --- | --- |
| `text-xs` | `text-caption` (11px) |
| `text-sm`, or `text-base` for body text | `text-body` (12px) |
| `text-base` or `text-lg` for a dialog or section title | `text-title` (14px) |
| `text-xl` | `text-h3` for a subsection heading, otherwise `text-heading` (16px) |
| `text-2xl` | `text-h2` (20px) |
| `text-3xl` and up | `text-h1` (26px) |
| `font-normal`, `font-light` | `font-regular` |
| `font-bold`, `font-extrabold` | `font-semibold` |
| `text-gray-700` to `-950`, `text-black` | `text-ink` |
| `text-gray-400` to `-600` | `text-ink-muted` |
| Tertiary labels | `text-ink-subtle` |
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
| `gap-1.5`, `h-9`, `h-14`, `w-20` | the nearest step: 0, 0.5 (2px), 1 to 8 including 2.5 and 3.5, 10, 12, 16 |

These keep Tailwind's names and values: spacing steps 0, 0.5, 1 to 8 including 2.5 and 3.5, 10, 12 and 16; `rounded-sm`, `-md`, `-lg` and `-full`; `max-w-3xs`, `-sm`, `-md` and `-xl`; `font-medium` and `font-semibold`; `sm:`, `md:` and `lg:`.
