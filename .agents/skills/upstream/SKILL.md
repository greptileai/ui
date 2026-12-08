---
name: upstream
description: Use when bringing something an app built into @greptile/ui, such as a `ui-local/` stand-in, app CSS that restyles a library component, a look matched to Figma in the app, or a fix the app made first. Studio is the usual source.
---

# Bringing a change from an app

An app's version shows what the app needs; it isn't code to copy. It was written for one screen under the app's looser rules: app CSS can use any value and scope an override to one menu. In the library the same change restyles every app. Work out what the app needed, then build it the library's way.

## Before writing code

1. **Find everything the app did.** The `ui-local/` file and its `ui-gaps.md` entry, and any CSS in the app that restyles a library component: selectors on its data attributes, roles or classes, often keyed to a `data-*` attribute the app added to it. Those override the library without showing up in its markup, so search the app's CSS for them. If you can't see the app's code, ask for it. Link each source in the PR description.
2. **Decide: a new default, or a second option.** If the app's look is how the component should look everywhere, change the default. Add a variant or size only when apps need both looks, and ask the designer which it is before adding one. An option only one app uses is a fork of the component.
3. **Use the library's names.** `compact`, `sm`, `md` and `lg` already mean set heights and text sizes (Button's `size` comment lists them). A new size takes the name whose values it matches, not the app's name for it.

## Converting values

- Map every value to the closest token in `src/theme.css`: spacing, text, radius, widths, colors, shadows. Snap to the nearest step rather than reproduce a pixel value. The `add-component` skill's Tailwind habits table covers the common ones.
- Never rebuild a value from tokens that mean something else, such as a width made with `calc()` from a container and two spacings. It's the raw value in disguise.
- Never pass a value through `style` or a CSS variable inside a component. Inline `style` carries only values computed at runtime, such as a percentage, and `bun run check` rejects `var()` and `calc()` in it.
- If no token is close, keep the library's existing rule for that property and say in the PR what the app used. A new token is a design decision for the user, not a way to make a port fit.

## Before opening the PR

- **Check what the change does everywhere.** An override scoped to one screen applies to every use once it's in the library. Look at keyboard focus (Base UI moves focus onto disabled items, so a highlight they lose hides focus), disabled and empty states, long text, both color schemes, and other components that render this one. `bun run see` each affected story.
- **Write the description for the reviewer:** where the change came from (links), what changes for existing uses (the screenshots workflow posts before and after), why any new prop, value or token is needed, and what the app deletes once it adopts the release: the `ui-local/` file, the CSS override, the `ui-gaps.md` entry.
