# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Everyday surfaces and actions are neutral. Use semantic colors for status, with Warm Yellow for warnings. Use the Axolotl accent sparingly for expressive moments.
- Borders and spacing separate things. Shadows show what sits above the page.
- Every visual effect (a fill, gradient, glow, shadow or tint) comes from a theme token, never a raw value. Before adding one, look at what existing components use for the same job and reuse it. A new effect is a token in `src/theme.css` with a comment saying what it's for, added because a design calls for it, not to decorate.
- No decorative icons, and no emoji in interface text.
- Icons come from [Phosphor](https://phosphoricons.com), at the weight that matches the text beside them. Nothing draws its own.
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- Use Greptile Sans Medium for H1–H3 (`font-heading font-medium`), DM Sans for interface and body text, and Space Mono for code. Use the compact 12/18 style (`text-caption`) for dense controls and code.
- One primary button per surface.
- Every component works in light and dark. The app picks the scheme for the whole page with a `scheme-*` class on `<html>`; nothing is styled for one scheme only.

## Tokens

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.

Use `border-surface-outline` for a soft edge around cards, panels, and overlays. Use `border-divider` for a subtle line between sections.

Use `bg-surface-canvas` behind neutral panels, `bg-surface-panel` for their fill, and `text-surface-content` or `text-surface-content-muted` for their text. Use `bg-surface-hover` for interactive items within them.
