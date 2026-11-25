import type { Story } from "../../stories";
import * as ComposerSurface from "./composer-surface";

export const Default: Story = {
  render: () => <ComposerSurface.Root><ComposerSurface.Transcript text="Give checkout a clearer flow." placeholder="Speak naturally." /></ComposerSurface.Root>,
};
