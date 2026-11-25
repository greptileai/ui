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

These are the only classes lint accepts. Tailwind's default palette and scales still exist in the app's CSS, but lint flags any class not listed here. Names Tailwind also has keep Tailwind's values, so the library's CSS changes none of them.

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

Tailwind's own names and values.

### Radius: `rounded-*`

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `4px` | Badges, small controls |
| `md` | `6px` | Buttons, inputs |
| `lg` | `8px` | Dialogs, cards |

Tailwind's own names and values. `rounded-full` is allowed too: pills, avatars, switch tracks.

### Width: `max-w-*`, `w-*`

| Token | Value | Use |
| --- | --- | --- |
| `3xs` | `16rem` | Tooltips, menus |
| `sm` | `24rem` | Confirmations |
| `md` | `28rem` | Dialogs, drawers |
| `xl` | `36rem` | Wide dialogs and drawers |
| `page` | `64rem` | Page content |

Tailwind's own: `3xs`, `sm`, `md`, `xl`.

### Breakpoints: `sm:`, `md:`, `lg:`

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `40rem` |  |
| `md` | `48rem` |  |
| `lg` | `64rem` |  |

Tailwind's own names and values.

### Text size: `text-*` (sets line height too)

| Token | Value | Use |
| --- | --- | --- |
| `caption` | `13px / 1.4` | Metadata, captions |
| `body` | `14px / 1.45` | Body text and controls |
| `title` | `16px / 1.5` | Dialog and section titles |
| `heading` | `20px / 1.4` | Page titles |

### Font family: `font-sans`, `font-mono`

The app's own fonts. The library sets none: components inherit the app's font.

### Font weight: `font-*`

| Token | Value | Use |
| --- | --- | --- |
| `regular` | `400` |  |
| `medium` | `500` |  |
| `semibold` | `600` |  |

Tailwind's own: `medium`, `semibold`.

### Shadow: `shadow-*`

| Token | Value | Use |
| --- | --- | --- |
| `raised` | `0px 1px 2px 0px #18181b14` | Things that sit slightly above the page |
| `overlay` | `0px 12px 32px -8px #18181b33` | Dialogs, drawers, popovers |

### Easing: `ease-*`

| Token | Value | Use |
| --- | --- | --- |
| `standard` | `cubic-bezier(0.2, 0, 0, 1)` | Every library transition |

### Duration: `duration-*`

| Token | Value | Use |
| --- | --- | --- |
| `standard` | `180ms` | Every library transition |

Library components only. App lint bans `ease-*`, `duration-*` and `delay-*`, so an app's `transition` keeps the app's default timing.
<!-- /generated:tokens -->
