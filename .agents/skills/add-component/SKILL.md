---
name: add-component
description: Use when adding a component to @greptile/ui, or adding a variant, size, side, or prop to an existing one.
---

# Adding a component or variant

1. **Check for overlap.** If the request names a new component that an existing contract already covers (for example, a "Modal" when Dialog exists), don't create it: say which component covers it, and extend that one only if something is genuinely missing. Read every `src/components/*/*.contract.ts`. If an existing component's purpose covers the need, extend that component (a new prop value, a story, a contract update) instead of adding a new one. If you can't tell whether two would overlap, stop and ask.
2. **Find the Base UI part.** List `node_modules/@base-ui/react/docs/react/components/` and read the doc for the part you're wrapping: Usage guidelines and Anatomy first. Then follow the `base-ui` skill.
3. **Write the contract**, `<name>.contract.ts`: purpose, useWhen, avoidWhen (each naming the component to use instead), and a canonical example. If the new component takes over a case another component's contract mentions, update that contract too.
4. **Write the stories**, `<name>.stories.tsx`: every story `requiredStories` in `src/contract.ts` lists for its kind, plus one per variant.
5. **Write the component**, `<name>.tsx`: a frozen namespace object of styled Base UI parts, like `dialog.tsx`. Token classes only; class maps are named `*Classes` so lint checks them. No `className` or `style` props.
6. Export it from `src/index.ts`.
7. **Look at it.** `bun run see --story <component>/<Story>` renders one story in a headless browser and saves a screenshot to `.see/`. Check the required stories, open each screenshot with your Read tool, and fix what looks wrong. It also lists accessibility problems.
8. Run `bun run generate`, then `bun run check`. Fix what it reports. Don't loosen a rule or add a token just to make a check pass; a missing token is a design decision to raise with the user.
