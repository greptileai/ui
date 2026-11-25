# Greptile UI

`@greptile/ui` is a set of React components built on [Base UI](https://base-ui.com) and Tailwind CSS v4, set up so coding agents build consistent UI. Base UI decides behavior, design tokens decide values, and each component's contract decides when to use it. Lint, types and `bun run check` enforce all three.

It works in any React app on Tailwind v4: Next.js App Router, Vite, React Router. The package is TypeScript source; the app's bundler compiles it.

- **Composites**, standard patterns built from primitives: ConfirmDialog.
- **Primitives**: Alert, AlertDialog, Badge, Button, Checkbox, Dialog, Drawer, Field, Menu, Popover, Select, Switch, Tabs, Tooltip.

## Use it in an app

The app needs React 19 and Tailwind CSS v4. The guardrail tooling runs on Bun, and `init` installs it.

1. Install from GitHub. The repo is private, so your git credentials need access.

   ```sh
   bun add github:greptileai/ui
   ```

2. Import the theme after Tailwind in the app's main stylesheet. It only adds: the token classes and the library's own. Tailwind's defaults, the app's fonts and its transition timing stay as they are.

   ```css
   @import "tailwindcss";
   @import "@greptile/ui/theme.css";
   ```

3. From the app's directory (in a monorepo, the app's package), set up the agent files, lint and scripts:

   ```sh
   bunx greptile-ui init
   ```

   It merges into what's there and is safe to run again. It adds a marked block to `AGENTS.md`, makes `CLAUDE.md` import it, creates or merges `.oxlintrc.json`, creates `ui-gaps.md`, adds `ui:check` and `ui:see` scripts, and links the `use-greptile-ui` skill into `.claude/skills/` and `.agents/skills/`. It also installs the tooling those scripts use (oxlint, the Tailwind lint plugin, Playwright and axe) as devDependencies, with bun if the app has a `bun.lock` and npm otherwise; they're optional peer dependencies, so an app that only uses the components doesn't download them. `--greptile` also merges the review rules into `.greptile/config.json`, and `--dry-run` only prints what it would do.

4. Install the browser `ui:see` uses, once per machine.

   ```sh
   npx playwright install chromium
   ```

`bun run ui:check` runs the lint canary, oxlint with the app preset, and the gap check. `bun run ui:see` screenshots the running app and lists accessibility problems and console errors; `--url` picks another address, `--click "<text>"` opens something first, `--mobile` uses a phone-width viewport, and `--strict` fails on serious problems. For an SPA, `greptile-ui see --dist dist` serves the folder its own build wrote; `see` never builds the app.

oxlint has to run under Bun (`bun --bun oxlint`): the preset's plugin is TypeScript, which Node won't load from `node_modules`. `init` names any script that runs it under Node.

When the library has nothing that fits, the app builds a stand-in in `src/ui-local/` (or `ui-local/` in an app without `src/`) and records it in `ui-gaps.md` by its path. A file input, for example, goes there for now.

`ui:check` fails on:

- a class that isn't a token (`DESIGN.md`), checked against `lint/strict.css` (Tailwind with only the tokens), a timing class, an arbitrary value, a `!` override, a `*:` child selector, or decoration: gradients, `/50`-style modifiers, opacity effects, blur, or rotations other than pointing an icon
- a `className` that isn't a string, a template, `cx`/`cn`/`clsx` of those, or a lookup into a `*Classes` object, and a `style` that sets anything but CSS variables (`--x`)
- a bare `input` (other than `type="hidden"`), `select`, `textarea` or `dialog`, and Base UI or another headless library outside the stand-in folder
- a disable comment in any source file: `oxlint-disable`, `eslint-disable`, `@ts-ignore`, `@ts-nocheck`, `@ts-expect-error`
- a stand-in that `ui-gaps.md` doesn't name

### Next.js

- Add `transpilePackages: ["@greptile/ui"]` to `next.config.ts`. Turbopack, the default bundler, won't compile the TypeScript source without it.
- Use Tailwind through `@tailwindcss/postcss` and put the two imports in `app/globals.css`.
- Server components can render any component, including parts such as `<Dialog.Root>`. Anything that takes a function (`onClick`, `onConfirm`, `onOpenChange`) must be rendered from a client component, as usual in the App Router.
- `ui:see` opens `http://localhost:3000`, so start `next dev` or `next start` first.

## How it's organized

```
tokens/                      design tokens, the only place raw values live
src/
  primitives/<name>/         styled Base UI parts and presentational elements
  composites/<name>/         standard patterns built only from primitives
    <name>.tsx               the component
    <name>.contract.ts       purpose, use when, don't use when
    <name>.example.tsx       canonical usage, imported from "@greptile/ui" and typechecked
    <name>.stories.tsx       the stories its kind requires
  index.ts                   the public API
  contract.ts                the contract shape and the stories each kind requires
  part.ts                    prop types that forbid className and style
  theme.css                  what apps import, generated from tokens/
lint/                        oxlint presets and rules, the lint canary, and the gap check
scripts/generate.ts          writes generated files; --check fails if any is stale
scripts/check/components.ts  each component is complete, exported, and safe for server components
tools/greptile-ui.ts         the greptile-ui command: init, check, see
tools/see.ts                 screenshots a running app, a static build, or one story
tools/stories.ts             renders every story and fails on errors or accessibility problems
skills/use-greptile-ui/      the skill apps link to
.agents/skills/              skills for agents working on this repo
app-kit/                     the files init installs or merges into an app
DESIGN.md                    design intent and token tables
```

`bun run generate` writes `src/theme.css`, `lint/strict.css` and the token tables in `DESIGN.md` from the tokens, and `skills/use-greptile-ui/components.md`, with each example's source, from the contracts. Don't edit those files by hand. `theme.css` only adds names Tailwind doesn't have; generate fails if a token reuses a Tailwind name with a different value. Lint checks classes against `lint/strict.css`, Tailwind with its theme reset to the tokens.

Components that use Base UI, hooks or event handlers start with `"use client"`; Badge and Alert stay server-safe. Multi-part components are module namespaces (`export * as Dialog`), as in Base UI, so server components can use `Dialog.Root`.

## Working on the library

Run `bun install`, and `npx playwright install chromium` once per machine.

| Command | What it does |
| --- | --- |
| `bun run generate` | Rewrites the generated files from `tokens/`, the contracts and the examples |
| `bun run see --story <component>/<Story>` | Builds the story page with Bun's bundler, renders one story, such as `dialog/Open`, at the viewport it asks for, and saves a screenshot to `.see/` |
| `bun run stories` | Renders every story in a headless browser; fails on a render error, a console error or a serious accessibility problem |
| `bun run check` | Generated files, complete components, lint canary, lint, typecheck, then every story |

Agents' instructions are in `AGENTS.md` (`CLAUDE.md` imports it) and the skills in `.agents/skills/`: `add-component`, `base-ui` (how it differs from Radix and shadcn) and `review-ui`. `.claude/skills` links to the same folder.

Greptile's review rules for this repo are in `.greptile/`.
