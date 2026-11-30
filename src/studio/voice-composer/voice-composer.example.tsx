import { VoiceComposer, type VoiceComposerProps } from "@greptile/ui/studio";

export function VoiceInput({ state, transcript, levels, onPause, onResume, onDone }: VoiceComposerProps) {
  return <VoiceComposer state={state} transcript={transcript} levels={levels} onPause={onPause} onResume={onResume} onDone={onDone} />;
}
