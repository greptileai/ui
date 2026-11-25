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

## Tokens

The tokens are `src/theme.css` (`node_modules/@greptile/ui/src/theme.css` in an app), where each one is commented.

Use `transition-control-colors` for selection fills, borders, and text. Use `transition-control-translate` for a moving control indicator such as a switch thumb. Both use the same easing and duration, and skip transitions when reduced motion is enabled.

Use `motion-safe:animate-control-exit` for a short fade and scale before removing a compact control.

Use `transition-progress-fill` for measured progress and `motion-safe:animate-progress-pending` for indeterminate progress.

Use `bg-spectrum` for a continuous multi-color accent and `bg-emitted-light` for the softer wash over a neutral surface. Apply `shadow-emitted-lift` and `inset-shadow-emitted-rim` independently for outer lift and an inner edge. Use `surface-raised` for ordinary raised cards.

Use `bg-workspace-canvas bg-workspace-atmosphere` on a workspace page that calls for the broad wash. Both utilities inherit `scheme-light` or `scheme-dark`; neutral cards and controls keep their own surface roles.
