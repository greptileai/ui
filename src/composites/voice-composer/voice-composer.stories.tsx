import { useEffect, useState } from "react";
import type { Story } from "../../stories";
import { VoiceComposer, type VoiceComposerProps } from "./voice-composer";

const levels = [0.12, 0.22, 0.18, 0.26, 0.12, 0.25, 0.35, 0.21, 0.35, 0.47, 0.29, 0.52, 0.61, 0.42, 0.68, 0.87, 0.7, 0.95, 0.63, 0.84, 0.66, 0.49, 0.53, 0.34, 0.46, 0.24, 0.31, 0.4, 0.32, 0.19, 0.33, 0.39, 0.28, 0.36, 0.21, 0.32];
const sampleTranscript = "Give checkout a calmer, clearer flow. Keep the important details in view.";

function Preview({ initial = "listening" }: { initial?: VoiceComposerProps["state"] }) {
  const [state, setState] = useState(initial);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (state !== "listening") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = getComputedStyle(document.documentElement).getPropertyValue("--transition-duration-control").trim();
    const controlDuration = Number.parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000);
    if (!Number.isFinite(controlDuration) || controlDuration <= 0) return;
    const updateInterval = controlDuration * 2;
    const interval = window.setInterval(() => {
      if (!motion.matches) setOffset(current => (current + 1) % levels.length);
    }, updateInterval);
    return () => window.clearInterval(interval);
  }, [state]);

  return (
    <VoiceComposer
      state={state}
      transcript={state === "error" ? "" : sampleTranscript}
      elapsed="00:08"
      levels={[...levels.slice(offset), ...levels.slice(0, offset)]}
      error="Check microphone access."
      onPause={() => setState("paused")}
      onResume={() => setState("listening")}
      onDone={() => setState("transcribing")}
      onRetry={() => setState("listening")}
    />
  );
}

function Themes({ initial }: { initial?: VoiceComposerProps["state"] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section data-agent-preview="Light" className="grid gap-3 p-4"><h2 data-agent-preview-detail="">Light</h2><Preview initial={initial} /></section>
      <section data-agent-preview="Dark" className="grid gap-3 p-4"><h2 data-agent-preview-detail="">Dark</h2><Preview initial={initial} /></section>
    </div>
  );
}

export const Default: Story = { render: () => <Preview /> };
export const Studio: Story = { render: () => <Themes /> };
export const Paused: Story = { render: () => <Themes initial="paused" /> };
export const Transcribing: Story = { render: () => <Themes initial="transcribing" /> };
export const Error: Story = { render: () => <Themes initial="error" /> };
