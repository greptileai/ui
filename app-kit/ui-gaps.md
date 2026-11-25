# UI gaps

Things this app needed that `@greptile/ui` doesn't provide yet, including missing tokens. Stand-ins live in `src/ui-local/`, or `ui-local/` at the root in an app without `src/`. Every file there needs an entry here that names its full path; `bun run ui:check` enforces it.

For each entry: what it does, where it's used, which components were ruled out and why, and the library component it should become.
