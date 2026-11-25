import { Button, Tooltip } from "@greptile/ui";

/** An icon-only button: its aria-label matches the tooltip. */
export function PinButton({ onPin }: { onPin: () => void }) {
  return (
    <Tooltip content="Pin project">
      <Button variant="ghost" size="sm" aria-label="Pin project" onClick={onPin}>
        <PinIcon />
      </Button>
    </Tooltip>
  );
}

function PinIcon() {
  return (
    <svg aria-hidden viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className="size-4">
      <path d="M6 2h4l-.5 4 2.5 2v1H4V8l2.5-2zM8 9v5" />
    </svg>
  );
}
