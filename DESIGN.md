# Design

## Intent

Products built with Greptile UI are work tools people keep open for hours. The interface is quiet and dense: content first, chrome second.

- Everyday surfaces and actions are neutral. Use semantic colors for status, with Warm Yellow for warnings. Use the Axolotl accent sparingly for expressive moments.
- Borders and spacing separate things. Shadows are only for things that float above the page: dialogs, drawers, popovers.
- No gradients, glass or blur effects, decorative icons, or emoji in interface text.
- Text is sentence case. Buttons name what they do ("Delete project", not "OK" or "Confirm").
- Use Greptile Sans Medium for H1–H3 (`font-heading font-medium`), DM Sans for interface and body text, and Space Mono for code. Use the compact 12/18 style (`text-caption`) for dense controls and code.
- One primary button per surface.

## Tokens

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.
