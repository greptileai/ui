---
name: use-greptile-ui
description: Use when building or changing UI in an app that depends on @greptile/ui, such as pages, dialogs, panels, menus, forms, buttons, notifications, or styling. Lists what components exist, when to use each, and what to do when none fits.
---

# Building UI with @greptile/ui

1. **Pick a component.** Read [components.md](components.md). Choose by "Use when", and read "Don't use when" before you commit: it names the right neighbor. Prefer a composite when one fits, such as ConfirmDialog to confirm a delete: it's the standard pattern, already assembled. Build from primitives only when no composite fits. Each component's example is the usage to copy.
2. **Use it as it is.** Import from `@greptile/ui`. Components don't take `className` or `style`; change them only through their props (`variant`, `size`, `tone`, `side`).
3. **Compose them into the app's own components.** A `ProjectRow` that arranges a Badge, a Menu and some text, or a `DeleteProjectButton` that renders ConfirmDialog with the app's wording, is normal app code: put it with the app's components. It isn't a gap and doesn't go in `ui-local/`.
4. **Server components** (Next.js App Router): a server component can import and render any component, including parts such as `<Dialog.Root>`. Anything you pass a function to (`onClick`, `onConfirm`, `onOpenChange`, `onCheckedChange`) must be rendered from a client component, a file that starts with `"use client"`.
5. **Page structure is yours.** Plain HTML (`main`, `header`, `section`, `ul`, `li`, `dl`, `p`, headings, and a `button` for a clickable row) styled with token classes is fine. Don't re-create what a component does: menus, dialogs, popovers, tooltips, selects, switches, checkboxes, tabs, notifications.
6. **Only token classes, written where lint can read them.** Every class must be a token: they're in `node_modules/@greptile/ui/src/theme.css`, each with a comment saying what it's for. Tailwind's other classes still work at runtime, but lint rejects them. No arbitrary values (`[...]`, `(...)`), colors outside the tokens, `!` overrides, `*:` child selectors, or timing classes (`duration-*`, `ease-*`, `delay-*`). Follow DESIGN.md's Intent section: no gradients, `/50`-style modifiers, opacity effects, blur, or rotations other than 90, 180 and 270 to point an icon. If a request asks for decoration, do the closest token-based version and say so.
   - `className` is a string, a template, `cx`/`cn`/`clsx` of those, or a lookup into a `*Classes` object of strings.
   - `style` may set only CSS variables, such as `style={{ "--progress": "40%" }}`.
   - Use the library's controls, not a bare `<input>`, `<select>`, `<textarea>` or `<dialog>`. `<input type="hidden">` is fine anywhere.
   - Don't define tokens. The theme is `@greptile/ui/theme.css`: the app's CSS doesn't set its token names (`--color-primary`, `--radius-md`, `--font-sans`), which would restyle the components, or add tokens of its own (`--color-brand` in `@theme`, a `tailwind.config.*`, `@config`). `ui:check` fails on all of these. A missing token is a request to the library: record it in `ui-gaps.md`.
7. **When the library can't do it** (no component for the job, or one lacks a variant you need):
   - Build the smallest version you need in the app's stand-in folder: `src/ui-local/<name>.tsx`, or `ui-local/<name>.tsx` at the root in an app without `src/` (a Next.js app with `app/` at the root). It's the only place the app may import `@base-ui/react` or render `<input type="file">`; token classes still apply.
   - Add an entry to `ui-gaps.md` that names the file by its full path, such as `src/ui-local/toast.tsx`: what it does, where it's used, which components you ruled out and why, and the library component it should become.
   - Record compromises too: if a library limit made you change what the user asked for, or a token you needed is missing, add that to `ui-gaps.md`.
8. **Look at it.** With the app running (`bun run dev`), run `bun run ui:see`: it opens the app in a headless browser and saves a screenshot to `.see/`. Pass `--url` for another address or page (or `--dist <dir>` to serve an SPA's existing build), `--click "<button text>"` (repeatable) to open menus, dialogs, or panels first, and `--mobile` for a phone-width view. Open the screenshot with your Read tool and fix anything that looks wrong: spacing, alignment, clipped text, missing states. Fix any serious accessibility problems it lists.
9. **Don't switch checks off.** `oxlint-disable`, `eslint-disable`, `@ts-ignore`, `@ts-nocheck` and `@ts-expect-error` comments fail `ui:check`, in any source file. Fix the cause, or record the gap.
10. Run `bun run ui:check` and the app's own checks before you finish. They must pass.
