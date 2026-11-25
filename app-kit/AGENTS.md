## UI: @greptile/ui

This app's UI comes from `@greptile/ui`.

- Before any UI work, use the `use-greptile-ui` skill (`.agents/skills/use-greptile-ui/SKILL.md`). In short: pick components by their "Use when" and "Don't use when", prefer a composite when one fits, never restyle them, use only token classes, and put anything the library lacks in `src/ui-local/` with an entry in `ui-gaps.md` that names the file's path.
- Look at your change before you finish: with the app running, `bun run ui:see` saves a screenshot to `.see/` (add `--click "<text>"` to open menus or panels, `--mobile` for phone width).
- `bun run ui:check` (lint canary, lint, gap register) must pass before you finish, along with the app's own checks.
