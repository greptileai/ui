# Greptile UI

`@greptile/ui` is a set of React components built on [Base UI](https://base-ui.com) and Tailwind CSS v4, set up so coding agents build consistent UI. Base UI decides behavior, design tokens decide values, and each component's contract decides when to use it. It works in any React app on Tailwind v4 and ships TypeScript source.

- **Composites**, standard patterns built from primitives: ConfirmDialog.
- **Primitives**: Alert, AlertDialog, Badge, Button, Checkbox, Dialog, Drawer, Field, Menu, Popover, Select, Switch, Tabs, Tooltip.

Its CSS is the app's theme: the tokens in `src/theme.css` set colors, type, spacing, radius, widths, breakpoints, shadows, motion and font, so the components look the same in every app. The guardrails (lint, CSS checks, a gap register, screenshots) are opt-in, through `greptile-ui init`.

## Use it in an app

The app needs React 19 and Tailwind CSS v4.

1. Install from GitHub (a private repo, so your git credentials need access):

   ```sh
   bun add github:greptileai/ui
   ```

2. In the app's main stylesheet, import the theme after Tailwind:

   ```css
   @import "tailwindcss";
   @import "@greptile/ui/theme.css";
   ```

   The tokens become the app's theme, including names Tailwind also has (`p-4`, `rounded-md`), the font and the default transition timing. Don't define those names in the app's own CSS: that restyles the components. Tailwind's other defaults still work, but lint rejects them.

3. From the app's directory (in a monorepo, the app's package), run `bunx greptile-ui init`. It merges into what's there, is safe to re-run, and sets up:
   - a marked block in `AGENTS.md`, imported from `CLAUDE.md`
   - `.oxlintrc.json` with the app preset
   - `ui-gaps.md`, the register of local stand-ins
   - `ui:check` and `ui:see` scripts, and their tooling as devDependencies
   - the `use-greptile-ui` skill, linked into `.claude/skills/` and `.agents/skills/`

   It warns when the app's CSS defines one of the theme's token names, naming the file and the variables: the app's definition would restyle the components. `--greptile` also merges review rules into `.greptile/config.json`; `--dry-run` only prints what it would do.

4. Once per machine, for `ui:see`: `npx playwright install chromium`.

### Checks

`bun run ui:check` runs the lint canary, the CSS check, oxlint with the app preset, and the gap check. It fails on:

- a class that isn't a token (`src/theme.css`; for a Tailwind default such as `text-sm`, the message names the token), an arbitrary value, `!`, `*:`, decoration or a timing class
- a `className` lint can't read, or a `style` that sets more than CSS variables
- a bare `input` (other than `type="hidden"`), `select`, `textarea` or `dialog`, and Base UI or another headless library outside the stand-in folder
- a lint or type disable comment in any source file
- a stand-in that `ui-gaps.md` doesn't name
- CSS that defines one of the theme's token names, or tokens of the app's own in an `@theme` block, a `tailwind.config.*` file or an `@config` directive

Lint's Tailwind entry point, `lint/strict.css`, has only the tokens, so it flags `bg-blue-500` though the class still works at runtime. oxlint must run under Bun (`bun --bun oxlint`) to load the preset's TypeScript plugin.

`bun run ui:see` screenshots the running app and lists accessibility problems and console errors (`--url`, `--click "<text>"`, `--mobile`, `--strict`, `--dist <dir>`).

When the library has nothing that fits, the app builds a stand-in in `src/ui-local/` (or `ui-local/` in an app without `src/`) and names it in `ui-gaps.md`. A file input, for example, goes there for now.

### Next.js

- Add `transpilePackages: ["@greptile/ui"]` to `next.config.ts`; Turbopack won't compile the TypeScript source without it.
- Use Tailwind through `@tailwindcss/postcss`, with the two imports in `app/globals.css`.
- Server components can render any component, including parts such as `<Dialog.Root>`. Pass functions (`onClick`, `onConfirm`) only from client components.

## How it's organized

Each component is a folder in `src/primitives/` (styled Base UI parts) or `src/composites/` (patterns built only from primitives) with the component, its guide (when to use it), an example and stories. Raw values live only in `src/theme.css`. `lint/` holds the app preset, its plugin, the canary and the CSS check; `tools/` the `greptile-ui` command; `app-kit/` what init installs.

## Working on the library

Run `bun install`, and `npx playwright install chromium` once per machine.

- The tokens are `src/theme.css`, written by hand. `bun run generate` writes `skills/use-greptile-ui/components.md` from the guides and examples.
- `bun run see --story <component>/<Story>` screenshots one story to `.see/`.
- `bun run catalog` serves a local site with the theme's colors and type and each component's guide, example and stories, and rebuilds it as you edit.
- `bun run check` runs everything, including every story in a headless browser.

Agents' instructions are in `AGENTS.md` (`CLAUDE.md` imports it) and `.agents/skills/`. Greptile's review rules are in `.greptile/`.
