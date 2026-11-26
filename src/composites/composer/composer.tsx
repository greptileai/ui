"use client";

import { useId, type ReactNode } from "react";
import { Button } from "../../primitives/button/button";
import * as ComposerSurface from "../../primitives/composer-surface/composer-surface";
import * as Field from "../../primitives/field/field";

export type ComposerProps = {
  /** The draft message. */
  value: string;
  /** Called with the new draft as the person types. */
  onValueChange: (value: string) => void;
  /** Called with the draft when the person presses Send. Send is disabled while the draft is blank. */
  onSend: (value: string) => void;
  /**
   * The text field's name for screen readers. It isn't shown.
   * @default "Message"
   */
  label?: string;
  /**
   * The prompt in the empty text field.
   * @default "What would you like to build?"
   */
  placeholder?: string;
  /**
   * The app's own controls, at the start of the row with Send, such as an icon-only Button to attach a file or a
   * Select for the mode. `disabled` disables them too.
   * @default undefined
   */
  controls?: ReactNode;
  /**
   * What goes with the message, between the draft and the controls, such as a Badge for each attached file.
   * @default undefined
   */
  attachments?: ReactNode;
  /**
   * While the message is on its way: Send shows a spinner and ignores presses, and the draft can't be edited.
   * @default false
   */
  sending?: boolean;
  /**
   * Dims the composer and disables the text field, Send, and every control in `controls`.
   * @default false
   */
  disabled?: boolean;
  /**
   * Why the message wasn't sent, below the draft, such as "Could not send. Your message is still here." Screen readers
   * announce it.
   * @default undefined
   */
  error?: string;
};

/**
 * A message input with a Send button, and room for attachments and the app's own controls, such as a mode picker.
 *
 * Use when:
 * - composing a chat or agent message
 * - showing attachments, an app-provided mode picker, or a send error with the draft
 *
 * Don't use when:
 * - recording a voice message: use VoiceComposer
 * - a text value saved with a form, such as a comment or a project description: use Field
 *
 * @kind layout
 */
export function Composer({
  value, onValueChange, onSend, label = "Message", placeholder = "What would you like to build?",
  controls, attachments, sending = false, disabled = false, error,
}: ComposerProps) {
  const errorId = useId();
  const blank = !value.trim();

  return (
    <form aria-label={label} aria-busy={sending || undefined} onSubmit={event => {
      event.preventDefault();
      if (!sending && !disabled && !blank) onSend(value);
    }}>
      <ComposerSurface.Root disabled={disabled}>
        <Field.Root name="message" invalid={Boolean(error)}>
          <Field.Textarea
            variant="plain"
            rows={2}
            aria-label={label}
            aria-describedby={error ? errorId : undefined}
            placeholder={placeholder}
            value={value}
            onValueChange={onValueChange}
            readOnly={sending}
          />
        </Field.Root>
        {attachments && <div className="flex flex-wrap gap-2">{attachments}</div>}
        {error && <output id={errorId}><ComposerSurface.Detail error>{error}</ComposerSurface.Detail></output>}
        <div className="flex flex-wrap items-center justify-between gap-2">
          {controls && <div className="flex flex-wrap items-center gap-2">{controls}</div>}
          <div className="ms-auto">
            <Button type="submit" size="sm" variant="primary" disabled={disabled || blank} loading={sending}>Send</Button>
          </div>
        </div>
      </ComposerSurface.Root>
    </form>
  );
}
