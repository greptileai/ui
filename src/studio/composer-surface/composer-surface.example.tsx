import { ComposerSurface } from "@greptile/ui/studio";

export function VoiceTranscript({ transcript }: { transcript: string }) {
  return (
    <ComposerSurface.Root raised>
      <ComposerSurface.Status>Listening</ComposerSurface.Status>
      <ComposerSurface.Transcript text={transcript} placeholder="Speak naturally." />
    </ComposerSurface.Root>
  );
}
