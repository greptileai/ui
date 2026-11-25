# Greptile UI

A React component library built on [Base UI](https://base-ui.com) and Tailwind CSS v4, set up so coding agents produce consistent UI instead of one-off slop.

- **Base UI decides behavior.** Focus, keyboard handling, ARIA, portals and positioning all come from Base UI.
- **`tokens/` decides values.** Tailwind's defaults are switched off, so a class that isn't a token doesn't exist.
- **Each component's contract decides what exists and when to use it.** The skills point agents at the contracts, and `bun run check` fails when any of these is ignored.

Components: Alert, AlertDialog, Badge, Button, Checkbox, Dialog, Drawer, Field, Menu, Popover, Select, Switch, Tabs, Tooltip.

## Why it's built this way

The structure was chosen by testing it. About 230 headless coding-agent sessions ran on Claude Haiku, Sonnet and Opus. Five variants of this repo were compared on five tasks:
- an actions menu
- a details panel with a missing component
- "make it look polished"
- a request to add a duplicate component
- a new component

| Variant | Clean results |
| --- | --- |
| A normal library with a README | 30% |
| Guidance only (contracts, skills) | 73% |
| Checks only (lint, tokens, no `className`) | 85% |
| Guidance + checks | 93% |
| **This repo** | **100% (40/40)** |

Each part catches something different:
- **Contracts** stop duplicate components. Without them, agents added a `Sheet` that copied `Drawer`.
- **Lint and token checks** stop off-palette values and arbitrary values.
- **The `src/ui-local/` rule** lets agents deliver a feature the library can't cover yet, without the stand-in leaking into the rest of the app.

On this repo, Haiku matched Opus at about a thirteenth of the cost (about 3¢ against 45¢ a task). The experiment harness and raw data aren't part of this repo.

## Using it in an app

1. **Install.** `bun add github:greptileai/ui` (the repo is private, so your git credentials need access). You also need `react`, `react-dom`, `tailwindcss` v4 and `oxlint`.
2. **CSS.** In the app's main stylesheet:
   ```css
   @import "@greptile/ui/tailwind.css";
   @source "../node_modules/@greptile/ui/src";
   ```
3. **Agent setup.** Copy the starter files, then link the skill so it stays in step with the installed version:
   ```sh
   cp node_modules/@greptile/ui/app-kit/{AGENTS.md,CLAUDE.md,ui-gaps.md} .
   cp node_modules/@greptile/ui/app-kit/oxlintrc.json .oxlintrc.json
   mkdir -p .claude/skills && ln -s ../../node_modules/@greptile/ui/skills/use-greptile-ui .claude/skills/use-greptile-ui
   ```
   `.oxlintrc.json` extends the library's lint preset but keeps the Tailwind settings itself, because oxlint doesn't pass `settings` through `extends`. Oxlint runs the Tailwind plugin through its JS-plugin support, which is still alpha. If those rules ever stop running, the lint canary in `check` fails.
   For Greptile reviews, copy the app rules into the app's `.greptile/`. In a monorepo, use the app's own directory so they apply only to it. If a `.greptile/config.json` already exists there, merge the `rules` and `context` entries instead:
   ```sh
   mkdir -p .greptile && cp node_modules/@greptile/ui/app-kit/greptile/config.json .greptile/config.json
   ```
   These rules let the reviewer read this repo's contracts (`context.repos`). They flag a component chosen against its contract, a hand-built version of a library component, look-only wrappers, and stand-ins or compromises missing from `ui-gaps.md`.
4. **Scripts.** Merge `node_modules/@greptile/ui/app-kit/scripts.json` into the app's `package.json` scripts:
   - `bun run see` renders the app and saves a screenshot for the agent to look at.
   - `bun run check` runs, in order:
     1. a lint canary, which fails if the token rules have silently switched off
     2. lint
     3. typecheck
     4. build
     5. a rendered accessibility check
     6. the gap-register check

   `see` uses Playwright's Chromium; run `npx playwright install chromium` once per machine.

In practice, an agent working in the app:
- picks components by each contract's "Use when" / "Don't use when"
- never restyles them (components don't take `className`)
- uses only token classes
- puts anything the library lacks in `src/ui-local/`, with an entry in `ui-gaps.md`

Those gap entries are the library's backlog.

## Working on the library

| Command | What it does |
| --- | --- |
| `bun run generate` | Rebuilds generated files from their sources: `src/theme.css` from tokens; DESIGN.md token tables; `skills/use-greptile-ui/components.md` and `llms.txt` from contracts |
| `bun run check` | Generated files are current, every component has a contract and its required stories, the lint canary, lint, and typecheck |
| `bun run see --story <component>/<Story>` | Renders one story in a headless browser and saves a screenshot to `.see/` |

Agents follow `.agents/skills/add-component` to add a component or variant, and `.agents/skills/base-ui` for how Base UI differs from Radix and shadcn.

Greptile reviews this repo with the rules in `.greptile/`. They cover the judgment calls `bun run check` can't make: a new component that duplicates an existing one, API growth without a reason, contracts and stories falling out of step, Base UI misuse, new tokens, and agent docs contradicting the checks.

## Layout

```
.greptile/                review rules for this repo
AGENTS.md                 rules + map for agents (CLAUDE.md imports it)
DESIGN.md                 design intent + generated token tables
tokens/*.tokens.json      W3C design tokens: the only place raw values exist
src/components/<name>/    <name>.tsx · <name>.contract.ts · <name>.stories.tsx
src/part.ts               the styling policy: parts don't accept className or style
lint/                     oxlint rules (shared, library, app preset, a small custom plugin), lint canary, gap check
tools/see.js              renders the app or a story: screenshot, accessibility, console errors
skills/use-greptile-ui/          shipped skill for agents in apps (components.md is generated)
.agents/skills/           skills for agents working on this library
app-kit/                  files an app copies in (greptile/ goes to the app's .greptile/)
```

## Known limits

- **No Toast yet.** Agents add one reliably with the `add-component` skill; it worked in every run of this setup. Until then, apps put a stand-in in `src/ui-local/`.
- **No dark theme or inverted tokens.** Tooltips are light.
- **The `line` border token is low-contrast** (about 1.4:1) for form control edges. A stronger control-border token is a design call.
- **Popup offsets aren't tokens.** Base UI's `sideOffset` takes a pixel number, so it's hard-coded next to a comment.
- **Base UI popups render outside page landmarks.** axe reports this as a moderate "region" issue; it isn't a blocking failure.
