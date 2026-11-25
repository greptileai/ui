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
    <section aria-label="Transcript" className="min-h-16 min-w-0">
      <p className={text ? "text-body break-words whitespace-pre-wrap" : "text-body text-composer-muted"}>
        {text || placeholder}
      </p>
    </section>
  );
}

const quietLevels = Array.from({ length: 36 }, () => 0.17);

export function Wave({ levels, active = false }: { levels?: readonly number[]; active?: boolean }) {
  const samples = levels?.length ? levels.slice(-48) : quietLevels;
  return (
    <div aria-hidden className="flex min-h-16 items-end gap-2 overflow-hidden rounded-wave bg-composer-wave bg-emitted-light p-2 inset-shadow-emitted-rim">
      <span className="voice-orb size-12 shrink-0 self-center bg-composer-artwork" />
      <div className="flex h-12 min-w-0 flex-1 items-end">
        {samples.map((sample, index) => (
          <span
            key={index}
            data-moving={active ? "" : undefined}
            className="voice-pixel-column min-w-0 flex-1 motion-safe:data-moving:animate-voice-pixel"
            style={{
              "--wave-level": Number.isFinite(sample) ? Math.max(0.08, Math.min(1, sample)) : 0.08,
              "--wave-position": `${index / Math.max(1, samples.length - 1) * 100}%`,
              "--wave-span": `${samples.length * 100}%`,
              "--wave-phase": index % 8,
            } as CSSProperties}
          />
        ))}
      </div>
    </div>
  );
}
