---
name: use-greptile-ui
description: Use when building or changing UI in an app that depends on @greptile/ui, such as pages, dialogs, panels, menus, forms, buttons, notifications, or styling. Lists what components exist, when to use each, and what to do when none fits.
---

# Building UI with @greptile/ui

1. **Pick a component.** Read [components.md](components.md). Choose by "Use when", and read "Don't use when" before you commit: it names the right neighbor. Prefer a composite when one fits, such as ConfirmDialog to confirm a delete: it's the standard pattern, already assembled. Build from primitives only when no composite fits. Each component's example is the usage to copy.
2. **Use it as it is.** Import from `@greptile/ui`. Components don't take `className` or `style`; change them only through their props (`variant`, `size`, `tone`, `side`).
3. **Server components** (Next.js App Router): a server component can import and render any component, including parts such as `<Dialog.Root>`. Anything you pass a function to (`onClick`, `onConfirm`, `onOpenChange`, `onCheckedChange`) must be rendered from a client component, a file that starts with `"use client"`.
4. **Page structure is yours.** Plain HTML (`main`, `header`, `section`, `ul`, `li`, `dl`, `p`, headings, and a `button` for a clickable row) styled with token classes is fine. Don't re-create what a component does: menus, dialogs, popovers, tooltips, selects, switches, checkboxes, tabs, notifications.
5. **Only token classes.** Every class must exist in the token set (`node_modules/@greptile/ui/DESIGN.md`). No arbitrary values (`[...]`, `(...)`) and no colors outside the tokens. Follow DESIGN.md's Intent section: no gradients, glass, blur, or decoration. If a request asks for those, do the closest token-based version and say so.
6. **When nothing fits** (no component for the job, or one lacks a variant you need):
   - Build the smallest version you need in `src/ui-local/<name>.tsx`. That folder is the only place the app may import `@base-ui/react`; token classes still apply.
   - Add an entry to `ui-gaps.md` that names the file by its full path, such as `src/ui-local/toast.tsx`: what it does, where it's used, which components you ruled out and why, and the library component it should become.
   - Record compromises too: if a library limit made you change what the user asked for, add that to `ui-gaps.md`.
7. **Look at it.** With the app running (`bun run dev`), run `bun run ui:see`: it opens the app in a headless browser and saves a screenshot to `.see/`. Pass `--url` for another address or page, `--click "<button text>"` (repeatable) to open menus, dialogs, or panels first, and `--mobile` for a phone-width view. Open the screenshot with your Read tool and fix anything that looks wrong: spacing, alignment, clipped text, missing states. Fix any serious accessibility problems it lists.
8. Run `bun run ui:check` and the app's own checks before you finish. They must pass.
