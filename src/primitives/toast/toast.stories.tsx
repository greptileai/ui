import { useEffect, useState } from "react";
import type { Story } from "../../stories";
import * as Toast from "./toast";

const messages = [
  { title: "Uploading your file…", data: { tone: "info" }, timeout: 0 },
  { title: "Pull request created.", data: { tone: "success" }, timeout: 0 },
  { title: "Upload failed. Try again.", data: { tone: "danger" }, timeout: 0 },
] as const;

function Publish({ long }: { long?: boolean }) {
  const { add } = Toast.useToast();
  useEffect(() => {
    if (long) {
      add({ id: "long", title: "Some files could not be uploaded to the shared project", description: "Check your connection. Files that finished uploading are already available in the project.", data: { tone: "danger" }, timeout: 0 });
    } else {
      for (const message of messages) add({ id: message.data.tone, title: message.title, data: { tone: message.data.tone }, timeout: message.timeout });
    }
  }, [add, long]);
  return null;
}

function Example({ dark = false, long }: { dark?: boolean; long?: boolean }) {
  const [container, setContainer] = useState<HTMLElement | null>(null);
  return (
    <section ref={setContainer} data-field-preview={dark ? "Dark" : "Light"} className={dark ? "min-h-screen rounded-lg p-4 scheme-dark" : "min-h-screen rounded-lg p-4 scheme-light"}>
      <h2 className="text-caption text-field-muted">{dark ? "Dark" : "Light"}</h2>
      {container && <Toast.Root portalContainer={container}><Publish long={long} /></Toast.Root>}
    </section>
  );
}

export const Tones: Story = { render: () => <Example /> };
export const LongMessage: Story = { render: () => <Example long />, viewport: "mobile" };
export const Studio: Story = Tones;
export const StudioDark: Story = { render: () => <Example dark /> };
