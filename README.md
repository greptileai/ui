# Greptile UI

React components and a theme for Greptile's apps. Every app gets the same components, colors, type and spacing, whether a person or a coding agent builds the UI.

- Primitives and composites, listed with what each is for in [`components.md`](skills/use-greptile-ui/components.md). [Base UI](https://base-ui.com) handles their focus, keyboard and screen reader behavior.
- A theme, `src/theme.css`, that sets the colors, type, spacing, radius, shadows and motion.
- A doc comment on each component that says when to use it and what to use instead. Coding agents find them through a skill.
- Optional checks that stop an app from restyling the components, and a tool that takes screenshots. `greptile-ui init` sets them up.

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

   The tokens become the app's theme, including names Tailwind also has (`p-4`, `rounded-md`), the font and the default transition timing. Don't define those names in the app's own CSS: that restyles the components. Tailwind's other classes still work, and the app's markup may use them.

   Status-screen gradients are an exception: set `--screen-gradient-tint` on `:root` to retint the glows together, or set individual `--screen-gradient-*` tokens for the stops a screen uses. Place these declarations in unlayered CSS or a layer after `base`. Use `light-dark(light, dark)` for different light and dark values.

3. From the app's directory (in a monorepo, the app's package), run `bunx greptile-ui init`. It merges into what's there, is safe to re-run, and sets up:
   - a marked block in `AGENTS.md`, imported from `CLAUDE.md`
   - `.oxlintrc.json` with the app preset
   - `ui-gaps.md`, where the app lists what it had to build itself
   - `ui:check` and `ui:see` scripts, and their tooling as devDependencies
   - the `use-greptile-ui` skill, linked into `.claude/skills/` and `.agents/skills/`

   It warns when the app's CSS defines an overlapping Tailwind theme token, naming the file and the variables: the app's definition would restyle the components. `--greptile` also merges review rules into `.greptile/config.json`; `--dry-run` only prints what it would do.

4. Once per machine, for `ui:see`: `npx playwright install chromium`.

### Dark mode

Every color in the theme works in light and dark, and every component follows the page's color scheme. The page is light until the app chooses:

```html
<html class="scheme-dark">        <!-- dark -->
<html class="scheme-light-dark">  <!-- follow the system setting -->
```

A theme toggle swaps that class. Put it on `<html>`, not on a section: menus, dialogs and other popups open at the end of the page, so they follow the page's scheme. Use the class, not an inline `style`: builds that rewrite `light-dark()` for older browsers only follow a color scheme set in CSS. Don't write `dark:` classes; the tokens already switch, and `dark:` follows the system setting rather than the class.

### Checks

When the library has nothing that fits, the app builds its own version in `src/ui-local/` (or `ui-local/` in an app without `src/`) and lists it in `ui-gaps.md`. A file input, for example, goes there for now.

`bun run ui:check` runs oxlint with the app preset and checks the app's CSS and `ui-gaps.md`. It fails on:

- class rules that silently turned off, such as when the Tailwind lint plugin can't find its settings
- a class that restyles a library component from outside: `!`, `*:` or `**:`, an arbitrary variant with a combinator (`[&_svg]:`), or an arbitrary property that sets a theme variable (`[--color-primary:red]`)
- an unknown class, such as a typo
- a `className` lint can't read, or a `style` that sets more than CSS variables
- a bare `input` (other than `type="hidden"`), `select`, `textarea` or `dialog`, and Base UI or another headless library outside `ui-local/`
- a lint or type disable comment in any source file
- a file in `ui-local/` that `ui-gaps.md` doesn't name
- CSS that defines one of the library's Tailwind theme tokens, or tokens of the app's own in an `@theme` block, a `tailwind.config.*` file or an `@config` directive

Lint's Tailwind entry point for apps is `lint/app.css`: Tailwind, then the theme, so lint knows the classes the app has. The library's own code lints against `lint/strict.css`, which has only the tokens. An app whose `.oxlintrc.json` still points at `lint/strict.css` fails the canary until `bunx greptile-ui init` updates it. oxlint must run under Bun (`bun --bun oxlint`) to load the preset's TypeScript plugin.

`bun run ui:see` screenshots the running app and lists accessibility problems and console errors (`--url`, `--click "<text>"`, `--mobile`, `--strict`, `--dist <dir>`).

### Next.js

- Add `transpilePackages: ["@greptile/ui"]` to `next.config.ts`; Turbopack won't compile the TypeScript source without it.
- Use Tailwind through `@tailwindcss/postcss`, with the two imports in `app/globals.css`.
- Server components can render any component, including parts such as `<Dialog.Root>`. Pass functions (`onClick`, `onConfirm`) only from client components.
- Register `next/link` once with `<LinkProvider link={Link}>` in a client component near the root, so the library's links navigate without reloading the page.

## How it's organized

Each component is a folder in `src/primitives/` (styled Base UI parts), `src/composites/` (patterns built only from primitives) or `src/studio/` (Studio's agent patterns, imported from `@greptile/ui/studio`) with the component, an example and stories. A doc comment on the component says when to use it. Raw values live only in `src/theme.css`. `lint/` holds the app preset, its plugin and the checks `ui:check` runs; `tools/` the `greptile-ui` command; `app-kit/` what init installs.

## Working on the library

Run `bun install`, and `npx playwright install chromium` once per machine.

- The tokens are `src/theme.css`, written by hand. `bun run generate` writes `skills/use-greptile-ui/components.md` from the components' doc comments.
- `bun run see --story <component>/<Story>` screenshots one story to `.see/`; add `--dark` for the dark color scheme.
- `bun run check` runs everything, including every story in a headless browser, in light and dark.
- On a pull request, the Screenshots workflow comments with one image for each story the pull request changes the look of: before and after across, a row per color scheme that changed, and what changed boxed. Components that change only through the theme fold into one collapsed section, unless no component changed directly, as in a theme-only pull request; then they show inline. `scripts/screenshots/` makes them; `bun scripts/screenshots/compare.ts <before> <after> <out>` runs it on two checkouts locally, and `bun scripts/screenshots/report.ts <out>` prints the comment.

Agents' instructions are in `AGENTS.md` (`CLAUDE.md` imports it) and `.agents/skills/`. Greptile's review rules are in `.greptile/`.
