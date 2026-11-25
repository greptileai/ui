import { Button } from "../../primitives/button/button";
import * as Surface from "../../primitives/composer-surface/composer-surface";

export type VoiceComposerProps = {
  state: "listening" | "paused" | "transcribing" | "error";
  transcript: string;
  elapsed?: string;
  /** Recent audio samples from the recorder, normalized to 0–1. */
  levels?: readonly number[];
  error?: string;
  onPause?: () => void;
  onResume?: () => void;
  onDone?: () => void;
  onCancel?: () => void;
  onRetry?: () => void;
};

const statusLabels = {
  listening: "Listening…",
  paused: "Microphone paused",
  transcribing: "Turning speech into text…",
  error: "Microphone unavailable",
};

/**
 * A voice input with a live transcript, pixel waveform, and recording controls.
 *
 * Use when:
 * - showing app-owned recording state and transcript text as a person speaks
 * - letting a person pause, resume, or finish an in-progress recording
 *
 * @kind layout
 */
export function VoiceComposer({
  state, transcript, elapsed, levels, error,
  onPause, onResume, onDone, onCancel, onRetry,
}: VoiceComposerProps) {
  const listening = state === "listening";
  const paused = state === "paused";

  return (
    <Surface.Root raised>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <Surface.Status>{statusLabels[state]}</Surface.Status>
        {elapsed && <Surface.Detail>{elapsed}</Surface.Detail>}
      </div>
      <Surface.Transcript text={transcript} placeholder={listening ? "Speak naturally." : "Your transcript will appear here."} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {state === "error" && error && <Surface.Detail error>{error}</Surface.Detail>}
        <div className="ms-auto flex flex-wrap gap-2">
          {onCancel && <Button type="button" size="sm" variant="secondary" onClick={onCancel}>Cancel</Button>}
          {listening && onPause && <Button type="button" size="sm" variant="secondary" onClick={onPause}>Pause</Button>}
          {listening && onDone && <Button type="button" size="sm" variant="primary" onClick={onDone}>Done</Button>}
          {paused && onResume && <Button type="button" size="sm" variant="primary" onClick={onResume}>Resume</Button>}
          {state === "error" && onRetry && <Button type="button" size="sm" variant="primary" onClick={onRetry}>Try again</Button>}
        </div>
      </div>
      <Surface.Wave levels={levels} state={listening || state === "transcribing" ? state : "still"} />
    </Surface.Root>
  );
}
