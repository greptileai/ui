# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Everyday surfaces and actions are neutral. Use semantic colors for status, with Warm Yellow for warnings. Use the Axolotl accent sparingly for expressive moments.
- Borders and spacing separate things. Shadows are only for things that float above the page: dialogs, drawers, popovers.
- No gradients, glass or blur effects, decorative icons, or emoji in interface text.
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- Use Greptile Sans Medium for H1–H3, DM Sans for interface and body text, and Space Mono for code. Use the compact 12/18 style for dense controls and code.
- One primary button per surface.

## Tokens

The shared palette serves both brand and product. Components reference semantic color classes such as `bg-surface` and `text-warning`. Tailwind's default palette and scales are switched off.

<!-- generated:tokens -->
### Color: `bg-*`, `text-*`, `border-*`, `ring-*`

| Token | Value | Use |
| --- | --- | --- |
| `surface` | `#FEFEFE` | Page and panel background |
| `surface-muted` | `#EEEEEE` | Hovered rows and sunken areas |
| `surface-pressed` | `#D6D6D6` | Pressed controls |
| `ink` | `#2A2A2A` | Primary text and icons |
| `ink-muted` | `#696969` | Secondary text |
| `line` | `#D6D6D6` | Borders and dividers |
| `focus` | `#545454` | Focus ring |
| `primary` | `#2A2A2A` | Primary action |
| `primary-hover` | `#3D3D3D` | Hovered primary action |
| `on-primary` | `#FEFEFE` | Text on primary |
| `danger` | `#BA2B35` | Destructive actions and errors |
| `danger-hover` | `#A0011F` | Hovered destructive action |
| `on-danger` | `#FEFEFE` | Text on danger |
| `danger-subtle` | `#FFE8E7` | Error message background |
| `scrim` | `#2A2A2A66` | Backdrop behind dialogs and drawers |
| `success` | `#004A2E` | Success text and icons |
| `success-subtle` | `#CAFCE0` | Success message background |
| `warning` | `#4B3B00` | Warning text and icons |
| `warning-subtle` | `#FDEEC0` | Warning message background |
| `info` | `#14269F` | Informational text and icons |
| `info-subtle` | `#E7EEFF` | Informational message background |
| `accent` | `#611562` | Expressive accent text and icons |
| `accent-subtle` | `#FFCFFE` | Expressive accent background |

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
| `heading` | `"Greptile Sans", "DM Sans", system-ui, sans-serif` | H1–H3 |
| `sans` | `"DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif` | Body and interface text |
| `mono` | `"Space Mono", ui-monospace, SFMono-Regular, Menlo, monospace` | Code, paths, and technical identifiers |

### Text size: `text-*` (sets line height too)

| Token | Value | Use |
| --- | --- | --- |
| `sm` | `12px / 1.5` | Compact controls, metadata, and code |
| `md` | `14px / 1.4285714285714286` | Standard controls and compact body text |
| `lg` | `16px / 1.5` | Body copy and compact component titles |
| `xl` | `20px / 1.4` | Large text |
| `h3` | `20px / 1.4` | Subsection headings |
| `h2` | `24px / 1.3333333333333333` | Section headings |
| `h1` | `32px / 1.1875` | Page headings |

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
