import type { Story } from "../../stories";
import * as ComposerSurface from "./composer-surface";

export const Default: Story = {
  render: () => (
    <ComposerSurface.Root>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <ComposerSurface.Status>Microphone paused</ComposerSurface.Status>
        <ComposerSurface.Detail>00:08</ComposerSurface.Detail>
      </div>
      <ComposerSurface.Transcript text="Give checkout a clearer flow." placeholder="Speak naturally." />
      <ComposerSurface.Wave state="still" />
    </ComposerSurface.Root>
  ),
};
