"use client";

import { Button, Toast } from "@greptile/ui";
import { StatusVisual } from "@greptile/ui/studio";

/** Inside `Toast.Root`: reports a finished test run with a picture of it. */
export function RunTests({ onRun }: { onRun: () => Promise<{ passed: number; failed: number }> }) {
  const toast = Toast.useToast();
  async function run() {
    const { passed, failed } = await onRun();
    toast.add({
      title: failed ? `${failed} tests failed` : "Tests passed",
      description: `${passed} of ${passed + failed} passed`,
      data: {
        visual: (
          <StatusVisual
            kind="pixels"
            cells={Array.from({ length: 27 }, (_, index) =>
              failed && index >= Math.round((27 * passed) / (passed + failed)) ? "danger" : "success",
            )}
          />
        ),
      },
    });
  }
  return <Button onClick={run}>Run tests</Button>;
}
