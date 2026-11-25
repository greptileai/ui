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

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.
