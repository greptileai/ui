"use client";

import { useId, type ReactNode } from "react";
import { Button } from "../../primitives/button/button";
import * as Surface from "../../primitives/composer-surface/composer-surface";
import * as Field from "../../primitives/field/field";

export type ComposerProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSend: (value: string) => void;
  label?: string;
  placeholder?: string;
  controls?: ReactNode;
  attachments?: ReactNode;
  sending?: boolean;
  disabled?: boolean;
  error?: string;
};

/**
 * A message input with shared send controls and space for context and attachments.
 *
 * Use when:
 * - composing a chat or agent message
 * - showing attachments, an app-provided mode picker, or a send error with the draft
 *
 * @kind layout
 */
export function Composer({
  value, onValueChange, onSend, label = "Message", placeholder = "What would you like to build?",
  controls, attachments, sending = false, disabled = false, error,
}: ComposerProps) {
  const errorId = useId();
  const canSend = !sending && !disabled && Boolean(value.trim());

  return (
    <form aria-label={label} aria-busy={sending || undefined} onSubmit={event => {
      event.preventDefault();
      if (canSend) onSend(value);
    }}>
      <Surface.Root disabled={disabled}>
        <Field.Root name="message" invalid={Boolean(error)}>
          <Field.Textarea
            appearance="plain"
            rows={2}
            aria-label={label}
            aria-describedby={error ? errorId : undefined}
            placeholder={placeholder}
            value={value}
            onValueChange={onValueChange}
            disabled={disabled}
            readOnly={sending}
          />
        </Field.Root>
        {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
        {error && <output id={errorId}><Surface.Detail error>{error}</Surface.Detail></output>}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {controls && <div className="flex flex-wrap items-center gap-2">{controls}</div>}
          <div className="ms-auto">
            <Button type="submit" size="sm" variant="primary" disabled={!canSend}>{sending ? "Sending…" : "Send"}</Button>
          </div>
        </div>
      </Surface.Root>
    </form>
  );
}
