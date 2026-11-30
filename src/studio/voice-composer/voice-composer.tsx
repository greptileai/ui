"use client";

import { Button } from "../../primitives/button/button";
import { Toggle } from "../../primitives/toggle/toggle";
import * as ComposerSurface from "../composer-surface/composer-surface";

const statusLabels = {
  listening: "Listening…",
  paused: "Microphone paused",
  transcribing: "Turning speech into text…",
  error: "Microphone unavailable",
};

export type VoiceComposerProps = {
  /**
   * Where the recording is: `listening` while the microphone records, `paused`, `transcribing` after Done while speech
   * becomes text, or `error` when the microphone can't be used.
   */
  state: keyof typeof statusLabels;
  /** The words heard so far. While it's empty, a prompt to speak shows instead. */
  transcript: string;
  /**
   * How long the recording has run, such as "00:08".
   * @default undefined
   */
  elapsed?: string;
  /**
   * Recent audio levels from the recorder, 0 to 1, oldest first. The waveform follows them while listening.
   * @default undefined
   */
  levels?: readonly number[];
  /**
   * What went wrong and how to fix it, shown in the `error` state, such as "Check microphone access."
   * @default undefined
   */
  error?: string;
  /**
   * Shows a Pause toggle while listening, and calls this when it's pressed.
   * @default undefined
   */
  onPause?: () => void;
  /**
   * Keeps the Pause toggle, pressed, while paused, and calls this when it's pressed again.
   * @default undefined
   */
  onResume?: () => void;
  /**
   * Shows Done while listening, to stop recording and turn the speech into text.
   * @default undefined
   */
  onDone?: () => void;
  /**
   * Shows Cancel in every state, to discard the recording.
   * @default undefined
   */
  onCancel?: () => void;
  /**
   * Shows Try again in the `error` state.
   * @default undefined
   */
  onRetry?: () => void;
};

/**
 * A voice input with a live transcript, pixel waveform, and recording controls.
 *
 * Use when:
 * - showing app-owned recording state and transcript text as a person speaks
 * - letting a person pause, resume, or finish an in-progress recording
 *
 * Don't use when:
 * - typing a message: use Composer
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
    <ComposerSurface.Root raised>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <ComposerSurface.Status>{statusLabels[state]}</ComposerSurface.Status>
        {elapsed && <ComposerSurface.Detail>{elapsed}</ComposerSurface.Detail>}
      </div>
      <ComposerSurface.Transcript text={transcript} placeholder={listening ? "Speak naturally." : "Your transcript will appear here."} />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {state === "error" && error && <ComposerSurface.Detail error>{error}</ComposerSurface.Detail>}
        <div className="ms-auto flex flex-wrap gap-2">
          {onCancel && <Button type="button" size="sm" variant="secondary" onClick={onCancel}>Cancel</Button>}
          {((listening && onPause) || (paused && onResume)) && (
            <Toggle size="sm" variant="secondary" pressed={paused} onPressedChange={(pause) => (pause ? onPause : onResume)?.()}>
              Pause
            </Toggle>
          )}
          {listening && onDone && <Button type="button" size="sm" variant="primary" onClick={onDone}>Done</Button>}
          {state === "error" && onRetry && <Button type="button" size="sm" variant="primary" onClick={onRetry}>Try again</Button>}
        </div>
      </div>
      <ComposerSurface.Wave levels={levels} state={listening || state === "transcribing" ? state : "still"} />
    </ComposerSurface.Root>
  );
}
