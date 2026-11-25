# Projects app

A small app for managing projects. Its UI comes from `@greptile/ui`.

- Before any UI work, use the `use-greptile-ui` skill (`.claude/skills/use-greptile-ui/SKILL.md`). In short: choose components by their "Use when" and "Don't use when", prefer a composite when one fits, never restyle them, use only token classes, and put anything the library lacks in `src/ui-local/` with an entry in `ui-gaps.md`.
- Look at your change before you finish: `bun run see` saves a screenshot of the running app (add `--click "<text>"` to open menus or panels).
- `bun run check` (lint, typecheck, build, a rendered accessibility check, gap register) must pass before you finish.
