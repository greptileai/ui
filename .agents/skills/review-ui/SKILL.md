---
name: review-ui
description: Use when reviewing a change to @greptile/ui components, tokens, or doc comments.
---

# Reviewing a UI change

The checks cover tokens, imports, doc comments, examples that typecheck, required stories that render without errors or serious accessibility problems, `"use client"` where a module needs it, a props type exported for every part, the props `Part` refuses, hand-written DOM behavior (finding elements, `focus()`, event listeners), every module in a component folder, generated files, and the layer rules: composites import no Base UI, use only layout classes, and import at least one primitive; primitives never import composites and spread props only through `strip`. Look for what they can't see:

1. **Overlap.** Does a new component do a job an existing component already covers, in either layer? Would a new prop on that component be enough?
2. **Layer.** Walk the decision table at the top of the `add-component` skill. Is a new primitive really a new Base UI part or presentational element, not an arrangement of existing primitives? Is a new composite a pattern that recurs across apps (the PR says who asked, or points to `ui-gaps.md` entries from two or more apps), not one screen's layout such as a `DeleteProjectDialog`? Is a new component only a look (a `DangerButton`) that should be a variant?
3. **API growth.** Each new prop, variant or event handler a part names in `Part<T, Handlers>` needs a reason; booleans that combine badly and one-off variants are the usual problems. A composite should expose the pattern's choices, not forward every prop of the primitives inside it.
4. **Behavior.** Does a primitive use Base UI's parts as its doc's Anatomy shows, rather than re-creating focus, keyboard, or dismissal handling? Does a composite stop at wiring primitives and simple state?
5. **States.** Do the stories show what really happens with long text, no data, and a narrow screen? Do they still read in dark (`bun run see --story <component>/<Story> --dark`)?
6. **Honest doc comments.** Do "Use when" and "Don't use when" match what the component actually does? Is the example the usage you'd want copied everywhere? Are other components' comments updated if this one takes over a case? A new composite usually takes over the standard case of the primitive it's built from.
7. **Icons.** Is every icon a Phosphor icon from `@phosphor-icons/react/ssr`, at a weight that matches the text beside it and the components around it, rather than an SVG drawn in the component?
8. **Tokens and apps.** `src/theme.css` is every app's theme, so a changed token restyles the apps' own pages too, not only the components. Is that the intent, and is the value in rem where it should scale with the root font? A new token is a design decision: it needs a reason and a comment saying what it's for. A new effect (gradient, glow, shadow, tint) should reuse what existing components use for the same job unless the design calls for a new one. Does the change add anything beyond tokens to the CSS apps import, such as a global style? Strictness belongs in lint.
9. **Brought from an app.** If the change came from an app, does it follow the `upstream` skill? Values mapped to the closest token rather than copied, the default changed rather than an option only that app uses, and the description saying where it came from and what the app deletes.
