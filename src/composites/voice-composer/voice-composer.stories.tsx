import { useEffect, useState } from "react";
import type { Story } from "../../stories";
import { VoiceComposer, type VoiceComposerProps } from "./voice-composer";

const levels = [0.12, 0.22, 0.18, 0.26, 0.12, 0.25, 0.35, 0.21, 0.35, 0.47, 0.29, 0.52, 0.61, 0.42, 0.68, 0.87, 0.7, 0.95, 0.63, 0.84, 0.66, 0.49, 0.53, 0.34, 0.46, 0.24, 0.31, 0.4, 0.32, 0.19, 0.33, 0.39, 0.28, 0.36, 0.21, 0.32];
const sampleTranscript = "Give checkout a calmer, clearer flow. Keep the important details in view.";

/** Cycles the sample levels while listening, two transition lengths apart, as a recorder would feed them. */
function Preview({ initial = "listening" }: { initial?: VoiceComposerProps["state"] }) {
  const [state, setState] = useState(initial);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (state !== "listening") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const duration = getComputedStyle(document.documentElement).getPropertyValue("--transition-duration-standard").trim();
    const standardDuration = Number.parseFloat(duration) * (duration.endsWith("ms") ? 1 : 1000);
    if (!Number.isFinite(standardDuration) || standardDuration <= 0) return;
    const interval = window.setInterval(() => {
      if (!motion.matches) setOffset(current => (current + 1) % levels.length);
    }, standardDuration * 2);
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

export const Default: Story = { render: () => <Preview /> };
export const Paused: Story = { render: () => <Preview initial="paused" /> };
export const Transcribing: Story = { render: () => <Preview initial="transcribing" /> };
export const Error: Story = { render: () => <Preview initial="error" /> };
export const NarrowViewport: Story = { render: () => <Preview />, viewport: "mobile" };
