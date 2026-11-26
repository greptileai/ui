# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Everyday surfaces and actions are neutral. Use semantic colors for status, with Warm Yellow for warnings. Use the Axolotl accent sparingly for expressive moments.
- Borders and spacing separate things. Use `surface-control` for a linear sheen, inner edges, and lift on compact filled controls. Use `surface-raised` for a rim and soft lift over a solid fill.
- Pair either treatment with a semantic background color. Use flat fills where the design calls for them, including ghost controls. Keep glass and blur effects out of shared controls.
- Avoid decorative icons and emoji in interface text.
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- Use Greptile Sans Medium for H1–H3 (`font-heading font-medium`), DM Sans for interface and body text, and Space Mono for code. Use the compact 12/18 style (`text-caption`) for dense controls and code.
- One primary button per surface.
- Every component works in light and dark. The app picks the scheme for the whole page with a `scheme-*` class on `<html>`; nothing is styled for one scheme only.

## Tokens

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.
