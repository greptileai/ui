import { Toolbar } from "@greptile/ui";

export function PickerRail() {
  return (
    <Toolbar.Root orientation="vertical" aria-label="Models">
      <Toolbar.ToolbarButton variant="ghost" size="sm">
        Claude
      </Toolbar.ToolbarButton>
      <Toolbar.ToolbarButton variant="ghost" size="sm">
        Codex
      </Toolbar.ToolbarButton>
    </Toolbar.Root>
  );
}
