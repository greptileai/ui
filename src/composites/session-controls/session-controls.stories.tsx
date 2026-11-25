import { useState } from "react";
import type { Story } from "../../stories";
import { SessionControls } from "./session-controls";

function Example({ initial }: { initial: "running" | "paused" | "stopped" }) {
  const [state, setState] = useState(initial);
  if (state === "stopped") return <SessionControls state={state} />;
  return state === "running"
    ? <SessionControls state={state} onPause={() => setState("paused")} onStop={() => setState("stopped")} />
    : <SessionControls state={state} onResume={() => setState("running")} onStop={() => setState("stopped")} />;
}

export const Default: Story = { render: () => <Example initial="running" /> };
export const States: Story = {
  render: () => (
    <div className="grid gap-4">
      <Example initial="running" />
      <Example initial="paused" />
      <Example initial="stopped" />
    </div>
  ),
};
