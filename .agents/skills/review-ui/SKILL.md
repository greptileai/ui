---
name: review-ui
description: Use when reviewing a change to @greptile/ui components, tokens, or contracts.
---

# Reviewing a UI change

The checks cover tokens, imports, contracts, required stories, and generated files. Look for what they can't see:

1. **Overlap.** Does a new component do a job an existing contract already covers? Would a new prop on that component be enough?
2. **API growth.** Read the diff of `api/greptile-ui.api.md`. Each new prop or variant needs a reason; booleans that combine badly and one-off variants are the usual problems.
3. **Behavior.** Does the component use Base UI's parts as its doc's Anatomy shows, rather than re-creating focus, keyboard, or dismissal handling?
4. **States.** Do the stories show what really happens with long text, no data, and a narrow screen?
5. **Contract honesty.** Do `useWhen` and `avoidWhen` match what the component actually does? Are other contracts updated if this one takes over a case?
