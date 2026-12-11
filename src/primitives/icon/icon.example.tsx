import { CheckCircleIcon } from "@phosphor-icons/react/ssr";
import { Icon } from "@greptile/ui";

export function SavedStatus() {
  return (
    <span className="inline-flex items-center gap-2">
      <Icon icon={CheckCircleIcon} tone="success" />
      Saved
    </span>
  );
}
