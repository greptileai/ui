---
name: review-ui
description: Use when reviewing a change to @greptile/ui components, tokens, or contracts.
---

# Reviewing a UI change

The checks cover tokens, imports, contracts, examples that typecheck, required stories that render without errors or serious accessibility problems, `"use client"` where a module needs it, generated files, and the layer rules (composites import no Base UI and use only layout classes). Look for what they can't see:

1. **Overlap.** Does a new component do a job an existing contract already covers, in either layer? Would a new prop on that component be enough?
2. **Layer.** Is a new primitive really a new Base UI part or presentational element, not an arrangement of existing primitives? Is a new composite a pattern that recurs across apps, not one screen's layout? Does a composite need a look that should be a variant on the primitive instead?
3. **API growth.** Each new prop or variant needs a reason; booleans that combine badly and one-off variants are the usual problems. A composite should expose the pattern's choices, not every prop of the primitives inside it.
4. **Behavior.** Does a primitive use Base UI's parts as its doc's Anatomy shows, rather than re-creating focus, keyboard, or dismissal handling? Does a composite leave behavior to its primitives?
5. **States.** Do the stories show what really happens with long text, no data, and a narrow screen?
6. **Contract honesty.** Do `useWhen` and `avoidWhen` match what the component actually does? Is the example the usage you'd want copied everywhere? Are other contracts updated if this one takes over a case? A new composite usually takes over the standard case of the primitive it's built from.
