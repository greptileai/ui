import { WorkspaceSwitcher, type WorkspaceSwitcherProps } from "@greptile/ui";

export function WorkspacePicker({ options, value, onValueChange, onCreate }: WorkspaceSwitcherProps) {
  return <WorkspaceSwitcher options={options} value={value} onValueChange={onValueChange} onCreate={onCreate} />;
}
