import { Toggle } from "@greptile/ui";

/** A filter over a list: pressed while it applies. The label stays "Owners" either way. */
export function OwnersFilter({ ownersOnly, onChange }: { ownersOnly: boolean; onChange: (ownersOnly: boolean) => void }) {
  return (
    <Toggle pressed={ownersOnly} onPressedChange={onChange}>
      Owners
    </Toggle>
  );
}
