// A stand-in may import Base UI. Everything else in the preset still applies.
import { Meter } from "@base-ui/react/meter";
import "./stand-in.module.css"; // expect: no-restricted-imports

export function Usage({ value }: { value: number }) {
  return (
    <Meter.Root value={value} className="flex flex-col gap-1">
      <Meter.Track className="h-2 rounded-full bg-surface-muted">
        <Meter.Indicator className="rounded-full bg-primary" />
      </Meter.Track>
    </Meter.Root>
  );
}

export const Gradient = () => <Meter.Track className="bg-linear-to-r from-primary" />; // expect: no-restricted-classes
export const BareInput = () => <input aria-label="Amount" />; // expect: no-bare-input
export const Upload = () => <input type="file" aria-label="Attachment" />;
export const InlineStyle = () => <div style={{ width: 40 }} />; // expect: no-inline-style
export const Role = () => <div role="slider" />; // expect: no-widget-roles
