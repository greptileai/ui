// Which components a change affects, decided from two checkouts: a component is affected when anything its stories
// render with differs, which is every file its stories file imports (directly or not) under src/, the CSS in its
// folder, and what every story renders with: the theme, its fonts and the installed packages.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, sep } from "node:path";
import { layerDir, layers, type Layer } from "../component-doc";

export type Component = { name: string; layer: Layer };
/** `direct` when a file in the component's own folder changed, not only something it renders with. */
export type Affected = Component & { direct: boolean };

/** What every story renders with, so a change to one affects every component. */
const shared = ["src/theme.css", "src/fonts", "bun.lock"];
const transpiler = new Bun.Transpiler({ loader: "tsx" });

/** Every component with a stories file, composites first, as the story page lists them. */
export function components(root: string): Component[] {
  return layers.flatMap((layer) => {
    const dir = join(root, "src", layerDir(layer));
    if (!existsSync(dir)) return [];
    return readdirSync(dir)
      .sort()
      .filter((name) => existsSync(join(dir, name, `${name}.stories.tsx`)))
      .map((name) => ({ name, layer }));
  });
}

function filesUnder(path: string): string[] {
  if (!existsSync(path)) return [];
  if (!statSync(path).isDirectory()) return [path];
  return readdirSync(path)
    .sort()
    .flatMap((entry) => filesUnder(join(path, entry)));
}

/** The stories file and every file under src/ it imports, following imports of imports. */
function imports(root: string, entry: string): string[] {
  const src = join(root, "src") + sep;
  const seen = new Set<string>();
  const visit = (file: string) => {
    if (seen.has(file)) return;
    seen.add(file);
    if (!/\.[jt]sx?$/.test(file)) return;
    let found: { path: string }[];
    try {
      found = transpiler.scanImports(readFileSync(file, "utf8"));
    } catch {
      return; // it doesn't parse: its content still counts, and the story page reports the error
    }
    for (const { path } of found) {
      let resolved: string;
      try {
        resolved = Bun.resolveSync(path, dirname(file));
      } catch {
        continue; // a package that isn't installed in this checkout; bun.lock stands for packages
      }
      if (resolved.startsWith(src)) visit(resolved);
    }
  };
  visit(entry);
  return [...seen];
}

function hash(root: string, files: Iterable<string>): string {
  const hash = createHash("sha256");
  for (const file of [...files].sort()) hash.update(`${relative(root, file)}\0`).update(readFileSync(file)).update("\0");
  return hash.digest("hex");
}

const folderOf = (root: string, { name, layer }: Component) => join(root, "src", layerDir(layer), name);

/** A hash of everything the component's stories render with, by path and content. */
function fingerprint(root: string, component: Component): string {
  const folder = folderOf(root, component);
  return hash(
    root,
    new Set([
      ...imports(root, join(folder, `${component.name}.stories.tsx`)),
      ...readdirSync(folder)
        .filter((file) => file.endsWith(".css"))
        .map((file) => join(folder, file)),
      ...shared.flatMap((path) => filesUnder(join(root, path))),
    ]),
  );
}

/**
 * Components whose stories render with different files after the change than before, or exist on one side only. A
 * change to the theme or a shared file affects every component, but only those whose own folder changed are direct.
 */
export function affected(before: string, after: string): Affected[] {
  const old = new Map(components(before).map((c) => [c.name, fingerprint(before, c)]));
  const now = components(after);
  const removed = components(before).filter((c) => !now.some((n) => n.name === c.name));
  const direct = (c: Component) => hash(before, filesUnder(folderOf(before, c))) !== hash(after, filesUnder(folderOf(after, c)));
  return [
    ...now.filter((c) => old.get(c.name) !== fingerprint(after, c)).map((c) => ({ ...c, direct: !old.has(c.name) || direct(c) })),
    ...removed.map((c) => ({ ...c, direct: true })),
  ];
}

// bun scripts/screenshots/affected.ts <before> <after>   prints the affected components' names, one per line
if (import.meta.main) {
  const [before, after] = process.argv.slice(2);
  if (!before || !after) {
    console.error("Usage: bun scripts/screenshots/affected.ts <before> <after>");
    process.exit(1);
  }
  for (const { name } of affected(before, after)) console.log(name);
}
