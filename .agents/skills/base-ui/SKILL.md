---
name: base-ui
description: Use when writing or changing a primitive in src/primitives/, the only code in @greptile/ui that imports @base-ui/react. Covers how Base UI differs from Radix and shadcn, and where the docs for the installed version are.
---

# Base UI

This applies to primitives (`src/primitives/`) only. Composites never touch Base UI: they import primitives, and lint rejects a Base UI import there.

The installed docs are authoritative: `node_modules/@base-ui/react/docs/react/` (`components/`, `handbook/`). Read the component's doc before writing code; don't rely on memory of Radix or older Base UI versions.

The docs' Tailwind demos use arbitrary values and the default palette. Take their structure, not their classes: map every class to a token class from `src/theme.css`.

| Radix / shadcn habit | Base UI |
| --- | --- |
| `asChild` | `render={<Element />}` |
| `Content` | `Popup` |
| `Overlay` | `Backdrop` |
| Floating content placed directly in `Portal` | `Portal` → `Positioner` (side, align, sideOffset) → `Popup` |
| `data-[state=open]`, `data-[state=closed]` | `data-open`, `data-closed` |
| Enter/exit with `animate-in` / `animate-out` | `transition ease-standard duration-standard` plus `data-starting-style:` and `data-ending-style:` |
| `onOpenChange(open)` | `onOpenChange(open, eventDetails)` |
| `@base-ui-components/react` | `@base-ui/react` |

Common anatomies:

- Dialog, AlertDialog: `Root` → `Trigger`, `Portal` → `Backdrop`, `Viewport` → `Popup` → `Title`, `Description`, `Close`
- Drawer: like Dialog, with `Content` inside `Popup`; `swipeDirection` on `Root`; position comes from your styles
- Popover, Menu, Tooltip, Select: `Root` → `Trigger`, `Portal` → `Positioner` → `Popup` (→ `Arrow`)

Pass a part's props through `strip` from `src/part.ts` before spreading them onto a Base UI part. Base UI sets its own inline styles (positioning, CSS variables) separately, so stripping `style` from props doesn't affect them. `strip` leaves event handlers, `role` and `tabIndex` alone: when a Trigger renders Button through `render`, Base UI passes its own handlers to Button that way. The types keep apps from passing them (`Part<T, Handlers>`).
