import type { CSSProperties, ReactNode } from "react";
import { cx } from "../../cx";

/**
 * The shared surface and transcript styling for composing a text or voice message.
 *
 * Use when:
 * - assembling a conversation input with a text field or a live transcript
 *
 * @kind layout
 */
export function Root({ children, raised = false, disabled = false }: {
  children: ReactNode;
  raised?: boolean;
  disabled?: boolean;
}) {
  return (
    <div
      data-disabled={disabled ? "" : undefined}
      className={cx(
        "grid w-full max-w-md min-w-0 gap-3 rounded-composer border border-composer-line bg-composer-surface bg-emitted-light p-4 text-composer-ink data-disabled:opacity-50",
        raised ? "shadow-emitted-lift inset-shadow-emitted-rim" : "shadow-raised",
      )}
    >
      {children}
    </div>
  );
}

export function Status({ children }: { children: ReactNode }) {
  return <output className="text-body font-medium">{children}</output>;
}

export function Detail({ children, error = false }: { children: ReactNode; error?: boolean }) {
  return <span className={error ? "text-caption text-composer-error" : "text-caption text-composer-muted"}>{children}</span>;
}

export function Transcript({ text, placeholder }: { text: string; placeholder: string }) {
  return (
    <div className="min-h-16 min-w-0">
      <p className={text ? "text-body break-words whitespace-pre-wrap" : "text-body text-composer-muted"}>
        {text || placeholder}
      </p>
    </div>
  );
}

const quietLevels = Array.from({ length: 36 }, () => 0);

export function Wave({ levels, state }: {
  levels?: readonly number[];
  state: "listening" | "transcribing" | "still";
}) {
  const samples = state === "listening" && levels?.length ? levels.slice(-48) : quietLevels;
  return (
    <div
      aria-hidden
      className="-mx-4 -mb-4 flex h-8 items-end justify-center overflow-hidden rounded-b-composer px-3 pb-1"
    >
      {samples.map((sample, index) => {
        const progress = index / Math.max(1, samples.length - 1);
        return (
          <span
            key={index}
            data-processing={state === "transcribing" ? "" : undefined}
            className="voice-pixel-column max-w-2 min-w-0 flex-1"
            style={{
              "--wave-level": Number.isFinite(sample) ? Math.max(0, Math.min(1, sample)) : 0,
              "--wave-progress": progress,
              "--wave-position": `${progress * 100}%`,
              "--wave-span": `${samples.length * 100}%`,
            } as CSSProperties}
          />
        );
      })}
    </div>
  );
}
