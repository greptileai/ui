import { SessionControls } from "@greptile/ui";

export function Example({ pause, stop }: { pause: () => void; stop: () => void }) {
  return <SessionControls state="running" onPause={pause} onStop={stop} />;
}
