"use client";

import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";
import * as Fieldset from "../../primitives/fieldset/fieldset";

export type RootProps = {
  /** The composer's rows: a status line, a transcript or text field, actions and a waveform. */
  children: ReactNode;
  /**
   * Lights the surface's edges and lifts it with a soft green glow, for a composer that sits over other content, such as
   * a recording in progress.
   * @default false
   */
  raised?: boolean;
  /**
   * Dims the surface and disables every control inside it, such as a text field and its send button. It reaches each
   * Field.Root inside the surface and every button; put a Switch, Checkbox or Select inside a Field.Root so it's
   * disabled too.
   * @default false
   */
  disabled?: boolean;
};

/**
 * The surface, status line and transcript for composing a text or voice message.
 *
 * Use when:
 * - assembling a conversation input with a text field or a live transcript
 *
 * Don't use when:
 * - recording a voice message with the standard controls: use VoiceComposer
 * - typing a chat or agent message with the standard Send button: use Composer
 *
 * @kind layout
 */
export function Root({ children, raised = false, disabled = false }: RootProps) {
  return (
    <div
      className={cx(
        "w-full max-w-md min-w-0 rounded-xl border border-surface-border bg-surface bg-glow p-4 text-ink",
        raised ? "shadow-glow" : "shadow-raised",
        disabled && "opacity-50",
      )}
    >
      <Fieldset.Root disabled={disabled}>
        <div className="grid min-w-0 gap-3">{children}</div>
      </Fieldset.Root>
    </div>
  );
}

export type StatusProps = { children: ReactNode };

/** What the composer is doing, such as Listening…. Screen readers announce it when it changes. */
export function Status({ children }: StatusProps) {
  return <output className="text-body font-medium">{children}</output>;
}

export type DetailProps = {
  children: ReactNode;
  /**
   * Shows the text as an error, such as a microphone that can't be reached.
   * @default false
   */
  error?: boolean;
};

/** A short note, such as the elapsed time or what went wrong. */
export function Detail({ children, error = false }: DetailProps) {
  return <span className={error ? "text-caption text-danger" : "text-caption text-ink-muted"}>{children}</span>;
}

export type TranscriptProps = {
  /** The words heard so far. */
  text: string;
  /** Shown while `text` is empty, such as "Speak naturally." */
  placeholder: string;
};

/** The words heard so far, in a region screen readers can find by the name Transcript. */
export function Transcript({ text, placeholder }: TranscriptProps) {
  return (
    <section aria-label="Transcript" className="min-h-16 min-w-0">
      <p className={text ? "text-body wrap-break-word whitespace-pre-wrap" : "text-body text-ink-muted"}>
        {text || placeholder}
      </p>
    </section>
  );
}

const quietLevels = Array.from({ length: 36 }, () => 0);

export type WaveProps = {
  /**
   * Recent audio levels from the recorder, 0 to 1, oldest first. The last 48 show while `state` is `listening`.
   * @default undefined
   */
  levels?: readonly number[];
  /**
   * `listening` follows `levels` as they change, `transcribing` pulses a flat row while speech becomes text, and `still`
   * holds a flat row, such as while paused.
   */
  state: "listening" | "transcribing" | "still";
};

/**
 * A row of dot columns along the bottom of the surface, as tall as the voice is loud and colored left to right through
 * the brand spectrum. Screen readers skip it.
 */
export function Wave({ levels, state }: WaveProps) {
  const listening = state === "listening";
  const samples = listening && levels?.length ? levels.slice(-48) : quietLevels;
  return (
    <div
      aria-hidden
      className={cx(
        "-mx-4 -mb-4 flex h-8 items-end justify-center overflow-hidden px-3 pb-1",
        state === "transcribing" && "motion-safe:animate-pulse",
      )}
    >
      {/*
        Each column slides as a window over its dots, which slide back by as much (dot-column, dot-stack): only translate
        changes, so levels animate on the compositor. While listening, both keep their own layers, so a new level never
        repaints anything.
      */}
      {samples.map((sample, index) => (
        <span
          key={index}
          className={cx(
            "dot-column max-w-2 min-w-0 flex-1 motion-safe:transition-transform ease-standard duration-standard",
            listening && "will-change-transform",
          )}
          style={{ "--level": Number.isFinite(sample) ? Math.max(0, Math.min(1, sample)) : 0 } as CSSProperties}
        >
          <span
            className={cx(
              "dot-stack block motion-safe:transition-transform ease-standard duration-standard",
              listening && "will-change-transform",
            )}
          >
            <span
              className="dot-fill spectrum-slice block"
              style={{ "--slice": index / Math.max(1, samples.length - 1), "--slices": samples.length } as CSSProperties}
            />
          </span>
        </span>
      ))}
    </div>
  );
}
