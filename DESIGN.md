# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Everyday surfaces and actions are neutral. Use semantic colors for status, with Warm Yellow for warnings. Use the Axolotl accent sparingly for expressive moments.
- Borders and spacing separate things. Shadows are for things that float above the page (`shadow-overlay`: dialogs, drawers, popovers), plus a soft lift under filled controls (`shadow-surface-control`) and raised cards (`shadow-surface-raised`).
- Fills are flat token colors. No gloss, glass or blur effects, decorative icons, or emoji in interface text. The one gradient is the soft fade of tinted controls (`surface-tinted`).
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- Use Greptile Sans Medium for H1–H3 (`font-heading font-medium`), DM Sans for interface and body text, and Space Mono for code. Use the compact 12/18 style (`text-caption`) for dense controls and code.
- One primary button per surface.
- Every component works in light and dark. The app picks the scheme for the whole page with a `scheme-*` class on `<html>`; nothing is styled for one scheme only.

## Tokens

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.

Use `transition-control-colors` for selection fills, borders, and text. Use `transition-control-translate` for a moving control indicator such as a switch thumb. Both use the same easing and duration, and skip transitions when reduced motion is enabled.

Use `motion-safe:animate-control-exit` for a short fade and scale before removing a compact control.

Use `transition-progress-fill` for measured progress and `motion-safe:animate-progress-pending` for indeterminate progress.
