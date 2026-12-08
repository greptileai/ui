## UI: @greptile/ui

This app's UI comes from `@greptile/ui`.

- Before any UI work, use the `use-greptile-ui` skill (`.agents/skills/use-greptile-ui/SKILL.md`). In short: pick components by their "Use when" and "Don't use when", prefer a composite when one fits, and never restyle them, from markup or from the app's CSS (selectors on a component's data attributes, roles or classes). Any Tailwind class is fine in the app's own markup; the tokens are the library's look, so prefer one where it fits. Tokens come only from `@greptile/ui/theme.css`: the app's CSS doesn't define token variables, and there's no `tailwind.config`. Composing them into the app's own components is normal app code. Only what the library can't do goes in `src/ui-local/` (or `ui-local/` in an app without `src/`), with an entry in `ui-gaps.md` that names the file's path. When the library's look or behavior is wrong for the app, that's a gap too: record it, then fix it in `@greptile/ui` with that repo's `upstream` skill rather than overriding it here.
- Look at your change before you finish: with the app running, `bun run ui:see` saves a screenshot to `.see/` (add `--click "<text>"` to open menus or panels, `--mobile` for phone width).
- `bun run ui:check` (lint canary, lint, gap register) must pass before you finish, along with the app's own checks.
