import { Kbd } from "@greptile/ui";

export function CommandShortcut() {
  return (
    <div className="flex items-center gap-2">
      <span>Open command palette</span>
      <Kbd>⌘K</Kbd>
    </div>
  );
}
