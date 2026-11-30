import { PushPinIcon } from "@phosphor-icons/react/ssr";
import { Button, Tooltip } from "@greptile/ui";

/** An icon-only button: its aria-label matches the tooltip. */
export function PinButton({ onPin }: { onPin: () => void }) {
  return (
    <Tooltip content="Pin project">
      <Button variant="ghost" size="sm" aria-label="Pin project" onClick={onPin}>
        <PushPinIcon aria-hidden weight="bold" className="size-4" />
      </Button>
    </Tooltip>
  );
}
