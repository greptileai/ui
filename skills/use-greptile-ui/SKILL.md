---
name: use-greptile-ui
description: Use when building or changing UI in an app that depends on @greptile/ui, such as pages, dialogs, panels, menus, forms, buttons, notifications, or styling. Lists what components exist, when to use each, and what to do when none fits.
---

# Building UI with @greptile/ui

1. **Pick a component.** Read [components.md](components.md). Choose by "Use when", and read "Don't use when" before you commit: it names the right neighbor. Prefer a composite when one fits, such as ConfirmDialog to confirm a delete: it's the standard pattern, already assembled. Build from primitives only when no composite fits.
2. **Use it as it is.** Import from `@greptile/ui`. Components don't take `className` or `style`; change them only through their props (`variant`, `size`, `tone`, `side`).
3. **Page structure is yours.** Plain HTML (`main`, `header`, `section`, `ul`, `li`, `dl`, `p`, headings, and a `button` for a clickable row) styled with token classes is fine. Don't re-create what a component does: menus, dialogs, popovers, tooltips, selects, switches, checkboxes, tabs, notifications.
4. **Only token classes.** Every class must exist in the token set (`node_modules/@greptile/ui/DESIGN.md`). No arbitrary values (`[...]`, `(...)`) and no colors outside the tokens. Follow DESIGN.md's Intent section: no gradients, glass, blur, or decoration. If a request asks for those, do the closest token-based version and say so.
5. **When nothing fits** (no component for the job, or one lacks a variant you need):
   - Build the smallest version you need in `src/ui-local/<name>.tsx`. That folder is the only place the app may import `@base-ui/react`; token classes still apply.
   - Add an entry to `ui-gaps.md` naming the file: what it does, where it's used, which components you ruled out and why, and the library component it should become.
   - Record compromises too: if a library limit made you change what the user asked for, add that to `ui-gaps.md`.
6. **Look at it.** Run `bun run see`: it builds the app, opens it in a headless browser, and saves a screenshot to `.see/`. Add `--click "<button text>"` (repeatable) to open menus, dialogs, or panels first, and `--mobile` for a phone-width view. Open the screenshot with your Read tool and fix anything that looks wrong: spacing, alignment, clipped text, missing states. Fix any serious accessibility problems it lists.
7. Run `bun run check` before you finish. It must pass.
