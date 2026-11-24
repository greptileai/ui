# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Surfaces are neutral. Color carries meaning (the primary action, danger), never decoration.
- Ink is the only accent. Danger is the only other hue.
- Borders and spacing separate things. Shadows are only for things that float above the page: dialogs, drawers, popovers.
- No gradients, glass or blur effects, decorative icons, or emoji in interface text.
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- One primary button per surface.

## Tokens

These are the only values available. Tailwind's default palette and scales are switched off, so a class not listed here doesn't exist.

<!-- generated:tokens -->
### Color: `bg-*`, `text-*`, `border-*`, `ring-*`

| Token | Value | Use |
| --- | --- | --- |
| `surface` | `#ffffff` | Page and panel background |
| `surface-muted` | `#f6f6f7` | Hovered rows, sunken areas |
| `surface-pressed` | `#ebebee` | Pressed controls |
| `ink` | `#18181b` | Primary text and icons |
| `ink-muted` | `#6b6b75` | Secondary text |
| `line` | `#dadade` | Borders and dividers |
| `focus` | `#18181b` | Focus ring |
| `primary` | `#18181b` | The one primary action on a surface |
| `primary-hover` | `#3f3f46` | Hovered primary action |
| `on-primary` | `#ffffff` | Text on primary |
| `danger` | `#c0362c` | Destructive actions and errors |
| `danger-hover` | `#a02c24` | Hovered destructive action |
| `on-danger` | `#ffffff` | Text on danger |
| `danger-subtle` | `#fdf0ef` | Background of an error message |
| `scrim` | `#18181b66` | Backdrop behind dialogs and drawers |
| `success` | `#237a3b` | Success text and icons |
| `success-subtle` | `#eef8f0` | Background of a success message |
| `warning` | `#94610a` | Warning text and icons |
| `warning-subtle` | `#fdf6e7` | Background of a warning message |
| `info` | `#2357a8` | Informational text and icons |
| `info-subtle` | `#eef4fd` | Background of an informational message |

### Spacing: `p-*`, `m-*`, `gap-*`, `inset-*`, `h-*`, `w-*`, `size-*`

| Token | Value | Use |
| --- | --- | --- |
| `0` | `0px` |  |
| `1` | `4px` |  |
| `2` | `8px` |  |
| `3` | `12px` |  |
| `4` | `16px` |  |
| `5` | `20px` |  |
| `6` | `24px` |  |
| `7` | `28px` |  |
| `8` | `32px` |  |
| `10` | `40px` |  |
| `12` | `48px` |  |
| `16` | `64px` |  |

### Radius: `rounded-*`

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `4px` | Badges, small controls |
| `md` | `6px` | Buttons, inputs |
| `lg` | `8px` | Dialogs, cards |
| `full` | `9999px` | Pills, avatars |

### Width: `max-w-*`, `w-*`

| Token | Value | Use |
| --- | --- | --- |
| `xs` | `16rem` | Tooltips, menus |
| `sm` | `24rem` | Confirmations |
| `md` | `28rem` | Dialogs, drawers |
| `lg` | `36rem` | Wide dialogs and drawers |
| `page` | `64rem` | Page content |

### Breakpoints: `sm:`, `md:`, `lg:`

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `40rem` |  |
| `md` | `48rem` |  |
| `lg` | `64rem` |  |

### Font family: `font-*`

| Token | Value | Use |
| --- | --- | --- |
| `sans` | `system-ui, -apple-system, "Segoe UI", sans-serif` |  |
| `mono` | `ui-monospace, SFMono-Regular, Menlo, monospace` |  |

### Text size: `text-*` (sets line height too)

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `13px / 1.4` | Metadata, captions |
| `md` | `14px / 1.45` | Body text and controls |
| `lg` | `16px / 1.5` | Dialog and section titles |
| `xl` | `20px / 1.4` | Page titles |

### Font weight: `font-*`

| Token | Value | Use |
| --- | --- | --- |
| `regular` | `400` |  |
| `medium` | `500` |  |
| `semibold` | `600` |  |

### Shadow: `shadow-*`

| Token | Value | Use |
| --- | --- | --- |
| `raised` | `0px 1px 2px 0px #18181b14` | Things that sit slightly above the page |
| `overlay` | `0px 12px 32px -8px #18181b33` | Dialogs, drawers, popovers |

### Motion: `transition`, `transition-colors`, `transition-opacity` use these defaults

| Token | Value | Use |
| --- | --- | --- |
| `duration` | `180ms` | Default transition duration |
| `easing` | `cubic-bezier(0.2, 0, 0, 1)` | Default transition easing |
<!-- /generated:tokens -->
